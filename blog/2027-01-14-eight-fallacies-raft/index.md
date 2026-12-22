---
title: "Eight fallacies climb aboard a Raft: mistakes to avoid in distributed systems"
slug: eight-fallacies-raft
date: 2027-01-14
authors: [mooga]
tags: ["engineering", "concepts"]
image: ./img/hero.png
description: "Lessons from running Weaviate's cluster metadata on Raft, with practical takeaways for building distributed systems on a consensus log."
---

Weaviate is a distributed vector database. You store your data once, and it spreads across many nodes, so it survives failures and handles a lot of load.

To do this, nodes **must** agree on the metadata: which collections exist, how many shards each one has, which node owns which shard, and who is in the cluster.

![A distributed database: a load balancer routes client requests across three nodes that each hold a copy of the schema and a subset of replicated shards.](./img/distributed-database.png)

Fortunately, there's a well-established solution to this problem: Raft, a distributed consensus algorithm.

Weaviate adopted Raft in May 2024 to manage the cluster metadata. Raft did exactly what we needed it to do: get our nodes to agree on the same changes in the same order. It made metadata changes fault tolerant and made several new features possible.

But as it turns out, solving consensus is only the beginning.

Since then, we've learned a lot about what it takes to build and operate a distributed database on top of Raft, sometimes the hard way.

Those lessons map surprisingly well to the [fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing), by engineers at Sun Microsystems in the 1990s:

1. The network is reliable.
2. Latency is zero.
3. Bandwidth is infinite.
4. The network is secure.
5. Topology doesn't change.
6. There is one administrator.
7. Transport cost is zero.
8. The network is homogeneous.

A key thread was that Raft kept every promise it made. The trouble was always in how it was used. This post covers our key lessons learned, with a checklist at the end for anyone building on Raft or any other consensus log.

## Before Raft

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Everyone must say yes</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacies:** The network is reliable · Topology doesn't change</span>

Until 1.25 (May 2024), Weaviate had no leader and no log. Every node kept its own full copy of the schema[^1], and a change worked like a group chat. The node that got the request proposed the change to everyone, waited for every node to reply OK, and then told everyone to apply it. This is a textbook two-phase commit.

It worked well on a good day. But any of these could cause bad days:

* **Two changes at once?** The second one failed. Only one schema change could be in flight across the whole cluster.
* **One node down?** Nobody could change anything. Every node had to say yes, and each node remembered every peer it had ever seen. Even a node you removed on purpose blocked schema changes until the others restarted.
* **A lost "commit" message?** Nothing resent it. That node quietly drifted out of sync until a restart (or a cluster-status check) triggered a schema repair.

That's two fallacies in one design: it assumed every message arrives, and that the set of nodes never changes.

![Before 1.25, Node A asks Node B and Node C to agree on adding a collection; with Node C down, no schema change can proceed for anyone.](./img/before-raft.png)

In 1.25 we moved the schema onto [HashiCorp's Raft library](https://github.com/hashicorp/raft), the same one behind Consul and Nomad. Now one leader keeps one ordered log, and a change commits once a majority (quorum) of voting nodes has it. Three voters tolerate one failure, five tolerate two, and a node that was down catches up from the log when it returns. Consensus: solved.

:::tip New to Raft?
[The Secret Lives of Data](http://thesecretlivesofdata.com/raft/) explains Raft visually, step by step.
:::

Over time, Raft became the backbone for managing much more of Weaviate's cluster metadata, well beyond the schema. We could build new features on the same log, without designing a separate consensus protocol for each one.

But there's a flip side: a mistake in how we used Raft could affect all of those features.

## Consensus is the beginning, not the end

Raft gets every node to agree on *what* happened. But what happens if a follower hasn't caught up yet when your next request arrives? What if a heavy workload leaves the leader too busy to send heartbeats? And what if replaying the log at startup accidentally deletes your data?

Raft's guarantees still hold. Solving those problems is up to you. Let me tell you about the problems we solved along the way.

![Raft agrees on what happened in one order and passes entries through apply; your code must apply them to memory and disk, keep the leader responsive, and restart safely.](./img/raft-log-boundary.png)

## Handling eventual consistency

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Wanna read what you just wrote?</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacy:** Latency is zero</span>

Raft guarantees that every node applies the same changes in the same order. It doesn't guarantee they apply them at the same moment. A change is committed once a majority (a quorum) has it, and each node applies it to its local copy shortly after, usually within tens of milliseconds. During those milliseconds, some followers may still be behind when a request arrives.

Say you create a collection and get a success response. That means a majority of nodes has stored the change and the leader has applied it. But if your next request lands on a follower that hasn't applied it yet, you could get a "class not found" or "shard not found" error for a collection that definitely exists.

We spent a good part of a year tracking down places where our code assumed every node was already up to date.

The fix was to wait for the right version. Every schema change has a version, its position in the Raft log. When one node forwards a request to another, it sends the schema version it's working from, and the receiving node waits until it has applied that version before answering.

When a node needs the latest schema directly, such as for a schema read or metadata lookup, it can ask the leader instead. Asking the leader is safe. But the leader is one node, which brings us to the next section.

![Eventual consistency: the leader has schema v42 with "Books" on its way to a follower still on v41; a write carrying v42 makes the follower wait for v42 before writing.](./img/eventual-consistency.png)

## Workload pressure destabilizes consensus

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Nodes are suffocating and getting voted out [HELP!]</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacies:** Bandwidth is infinite · Transport cost is zero</span>

Our system has one leader. To integrate with HashiCorp's Raft library, Weaviate implements Raft's finite state machine (FSM) interface, and on each node Raft calls that `Apply` method to update local state, one committed log entry at a time. In this arrangement, we found two ways that updates can be stalled:

![One leader, many hands: imports, queries, reindexing, and task progress overload the leader until heartbeats arrive late and a follower starts an election.](./img/leader-under-load.png)

**Do something slow inside `Apply`.** Anything slow there stalls every change behind it. When one bug left `Apply` waiting forever on a lock, heartbeats kept flowing, so nobody called an election and schema changes queued up and never returned. Replacing the stuck node didn't help either as the next leader could hit the same race.

So, keep `Apply` fast: write a transitional state through Raft, do the heavy work in the background, and then write the final state through the leader.

**Hammer the leader.** Imports, queries and reindexing compete with Raft for CPU time, memory and network bandwidth. If a follower goes too long without hearing from the leader, it starts an election. In an undersized cluster, the next leader can run into the same problem.

If every request also needs a round trip to the leader, the leader quickly becomes a bottleneck. The same applies to frequent writes: when our distributed task manager started recording progress through Raft, we capped how often each work unit can write instead of writing on every step.

### How we mitigated leadership instability

We're not the first to hit this. [Consul](https://github.com/hashicorp/consul/issues/1969) and [Nomad](https://discuss.hashicorp.com/t/nomad-server-leader-change-per-minute-when-high-workload/23395) users saw frequent elections under load with the same Raft library.

How can that happen when average CPU usage looks fine? A burst of activity (e.g. imports) can keep every core too busy send heartbeats. Under memory pressure, Or Go's garbage collector can run more often, leaving even less CPU time for Raft. In summary, a busy leader can look just like a dead one.

The [Consul docs](https://developer.hashicorp.com/consul/docs/reference/architecture/server) warn that too little CPU can cause leadership instability. Consul's `raft_multiplier` scales the heartbeat, election and leader-lease timeouts. It defaults to 5, and Consul recommends 1 only on dedicated servers.

Our Raft doesn't get dedicated servers: it shares every node with the database doing imports and vector indexing. We borrowed this idea from Consul and introduced `RAFT_TIMEOUTS_MULTIPLIER`. Since Weaviate 1.34, it defaults to 5.

A follower now waits at least 5 seconds without hearing from the leader before calling an election, instead of 1. The price is that a leader that really died takes a few seconds longer to replace. We'll take a slow, rare failover over a fast, constant one.

## Replay deletes the wrong collection's files

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>History repeats itself</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacy:** A ninth one, not on Sun's list (Every command runs exactly once)</span>

Sun's list stops at eight, but we found a ninth the hard way: don't assume a command in the Raft log runs only once. A node may replay it at startup.

At startup a node rebuilds its state by replaying the Raft log. The schema lives in memory, so rebuilding it from the log is deterministic and always safe. The data lives on disk, and that's where it gets exciting.

Picture this log: create Books, delete Books, create Books again with new data inside. Replay it line by line with side effects, and the old "delete Books" happily wipes the new Books. (Fortunately, we caught this one in testing, not in production.)

The fix: on startup, each node takes the last command in its local log (or its latest snapshot) as the last change it assumes has already reached disk. It replays everything up to there into memory only, rebuilds storage from that schema, and applies newer entries to disk as usual.

![Replay with side effects: replaying "#1 create Books", "#2 delete Books", and "#3 create Books (new data)" at startup lets the old delete wipe the new collection on disk unless earlier entries replay into memory only.](./img/replay-side-effects.png)

There's a related trap: Raft keeps the schema in sync, not the storage underneath it. If a follower fails to apply a committed change to its storage, only that follower knows.

Reads can cause the same drift. If `autoTenantActivation` is enabled, Weaviate automatically activates a COLD tenant when a user's request needs it. That's useful for user requests, but some internal lookups could trigger it too.

We met **zombie tenants** that came back to life after we'd switched them off and found empty shards on nodes that didn't own them.

The fix was to separate looking up a shard from creating or activating one. Reads served for other nodes no longer create shards, and background jobs and internal lookups leave COLD tenants alone.

Snapshots are part of startup too. Once the log passes 8,192 entries (the default; user can change it), Raft compacts it into a snapshot, and a restarting node loads that snapshot first.

When RBAC moved into Raft, snapshots kept saving only the schema. Roles lived in the log but not in the snapshot. Once Raft compacted away the old entries, nodes restored from a snapshot lost those roles.

Dev clusters rarely get that far. Anything you put into Raft needs a test for snapshot and restore, not just for `Apply`. Test all three methods of the FSM interface: `Apply`, `Snapshot` and `Restore`.

## Cross-cluster Raft traffic after an IP swap

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Wrong cluster, right IP [who are you?]</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacies:** Topology doesn't change · The network is secure · There is one administrator</span>

Take two clusters that share one pool of dynamic IPs. Two nodes from different clusters restart at the same time and swap IPs. Raft knows its peers by address, which is like recognizing your friends by the chair they sit in. It cheerfully keeps talking to the old IP, which now belongs to a node in someone else's cluster. Nothing about a TCP connection says "wrong cluster".

![An IP address is not an identity: Cluster 1's leader dials 10.0.0.5 after Node 2 restarted onto 10.0.0.9, reaching Node X in Cluster 2 until mTLS or separate networks block cross-cluster traffic.](./img/ip-not-identity.png)

Weaviate already runs [memberlist](https://github.com/hashicorp/memberlist), a gossip protocol that tracks which nodes are alive and where they are.

Our first fix had Weaviate hand Raft a deliberately invalid address for any peer that memberlist didn't know, so it would never dial a stale IP.

That caused its own trouble during rollouts, so today, mTLS in our cloud's network layer, outside Weaviate, refuses connections between clusters. If you self-host several clusters on a shared network, you need an equivalent control.

You also aren't the only administrator. In another case, someone reconfigured a load balancer, a hard-coded address changed, and the Raft configuration ended up listing unreachable members, leaving too few voters to elect a leader.

An IP address by itself is not an identity.

## Rolling updates without losing the cluster

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Two versions walk into the same log</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacy:** The network is homogeneous</span>

During a rolling update your cluster is bilingual. Old and new nodes share one Raft log, and after a downgrade the old version has to read what the new one wrote. Any changes to the command format must still let older nodes read the log. Each one is a protobuf envelope, mostly with a JSON payload inside: adding a field is fine, while removing, renaming or reusing one breaks the rollout.

![For a few minutes during a rolling update, Node 1 on v1.41, Node 2 restarting to v1.42, and Node 3 on v1.42 all read and write one Raft log; adding a field works, while removing, renaming, or reusing one breaks it.](./img/rolling-updates-bilingual.png)

Unit tests don't prove much here. The real test is upgrades, downgrades and rolling restarts in our chaos pipeline. If a Raft change passes those, we believe it. Still, backward compatibility is a must, and it's hard: be careful with every change to what goes into the Raft log. You need to track which command formats each version can read, either in your code or in metadata stored in the log itself. We're planning more work here, so that nodes in a cluster know which versions their peers are running.

## What one log made possible

<div className="tw-mb-3 tw-text-base tw-text-[#8a93a9]"><em>Everybody on the Raft</em></div>

> <span className="tw-block tw-text-sm tw-leading-relaxed tw-text-[#8a93a9]">**Fallacy:** none, for once</span>

Earlier I said Raft became the backbone for much more than the schema. Here's what rides on it today, each one a handful of new commands and an apply function rather than a new protocol:

* **Roles, permissions and database users.** Define them once, and every node enforces the same rules.
* **Collection aliases.** Point a name at a different collection, and clients keep using the same name.
* **Tenant states.** Switch tenants between active, inactive and offloaded, and every node agrees on where each one stands.
* **Replica movement.** Move or copy a shard to another node while it keeps serving. Every step of the move goes through the log, so every node agrees on where the shard lives.
* **Cluster-wide background tasks.** Jobs that run on every node record their progress in the log, so the cluster knows when all of them are done.

## What to take away

Raft guarantees that every node agrees on the same changes in the same order. That's the whole promise, and it holds. Everything else depends on how you use it:

* Give every change a version, and make reads wait for the version they need.
* Keep apply fast, deterministic and idempotent. Do slow work outside it, and record the result through the log.
* Never re-run side effects on replay. Track what has already reached the disk.
* Identify peers by who they are, not by their address.
* For everything new you put in the log, test snapshot and restore, upgrades and downgrades.
* Treat the leader as a scarce resource, and cache what you can.

Our friends at Antithesis used AI, TLA+ and their own testing platform to [verify formal models of two Raft implementations](https://antithesis.com/blog/2026/verifying-formal-models/), including HashiCorp's Raft, the library Weaviate uses. They found bugs in both. Raft's promise holds on paper. Everything between that promise and your disk is yours to test.

Test as if every fallacy on Sun's list will come true, because sooner or later each one does. Then build so that when it happens, your users never notice.

[^1]: In Weaviate, "schema" means more than the data schema (collections and properties); it also includes index, replication, and tenant configurations.
