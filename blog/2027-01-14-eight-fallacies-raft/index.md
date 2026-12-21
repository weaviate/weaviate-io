---
title: "Eight fallacies walk into a Raft log: mistakes to avoid in distributed systems"
slug: eight-fallacies-raft
date: 2027-01-14
authors: [mooga]
tags: ["engineering", "concepts"]
image: ./img/hero.png
---

# Eight fallacies walk into a Raft log: mistakes to avoid in distributed systems

Weaviate is a distributed vector database. You store your data once, and it spreads across many nodes, so it survives failures and handles a lot of load.

To do this, nodes **must** agree on the metadata: which collections exist, how many shards each one has, which node owns which shard, and who is in the cluster.

Fortunately, there's a well-established solution to this problem: Raft, a distributed consensus algorithm. Weaviate 1.25 adopted Raft in May 2024 to manage the cluster metadata. It made metadata changes fault tolerant and laid the foundation for a whole host of new features.

But as it turns out, solving consensus is only the beginning. Since then, we've learned a lot about what it takes to build and operate a distributed database on top of Raft, sometimes the hard way. What could possibly go wrong? Eight things, officially. In the 1990s, engineers at Sun Microsystems wrote down the [fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing), the assumptions everyone makes on day one and regrets by day thirty:

1. The network is reliable.
2. Latency is zero.
3. Bandwidth is infinite.
4. The network is secure.
5. Topology doesn't change.
6. There is one administrator.
7. Transport cost is zero.
8. The network is homogeneous.

We have stepped on every one of them. Spoiler: Raft kept every promise it made. The trouble was always in how it was used. This post covers our key lessons learned, with a checklist at the end for anyone building on Raft or any other consensus log.

![](./img/image-1.png)

## Before Raft: everyone must say yes

*Fallacy: The network is reliable · Topology doesn't change*

Until 1.25 (May 2024), Weaviate had no leader and no log. Every node kept its own full copy of the schema, and a change worked like a group chat. The node that got the request proposed the change to everyone, waited for every node to reply OK, and then told everyone to apply it. This is a textbook two-phase commit.

It worked on a good day. But note what used to happen with:

* **Two changes at once?** The second one failed. Only one schema change could be in flight across the whole cluster.
* **One node down?** Nobody could change anything. Every node had to say yes, and each node remembered every peer it had ever seen. Even a node you removed on purpose blocked schema changes until the others restarted.
* **A lost "apply" message?** Nothing resent it. That node quietly drifted out of sync until a restart (or a cluster-status check) triggered a schema repair.

That's two fallacies in one design: it assumed every message arrives, and that the set of nodes never changes.

 ![](./img/image-2.png)

In 1.25 we moved the schema onto [HashiCorp's Raft library](https://github.com/hashicorp/raft), the same one behind Consul and Nomad. This meant one leader, one ordered log, and a change only needs a majority. The leader keeps re-sending changes until followers catch up. That alone made schema changes fault tolerant: with three voting nodes, the schema can still change with any one of them down, and with five, with any two down. A node that was down catches up from the log when it comes back, instead of waiting for a restart to repair it. Consensus: solved. (New to Raft? [The Secret Lives of Data](http://thesecretlivesofdata.com/raft/) explains it visually, step by step.)

Raft also became the backbone for much more than the schema. Over time, Raft became the backbone for managing much more of Weaviate's cluster metadata, well beyond the schema. With one log that every node agrees on, each new feature that needs the whole cluster to agree builds on it instead of inventing its own protocol, and gets the same fault tolerance.

But there's a flip side: every feature built on Raft also inherits whatever mistakes you make around it.

## Consensus is the beginning, not the end

Raft gets every node to agree on *what* happened. But what happens if a node fails to apply a change to its local storage? What if a heavy workload leaves the leader too busy to send heartbeats? And what if replaying the log at startup accidentally deletes your data?

Raft's guarantees still hold. Solving those problems is up to you. Let me tell you about the problems we solved along the way.

 ![](./img/image-3.png)

## Handling eventual consistency: wanna read what you just wrote?

*Fallacy: Latency is zero*

Raft guarantees that every node applies the same changes in the same order. It doesn't guarantee they apply them at the same moment. A change is committed once a majority (a quorum) has it, and each node applies it to its local copy shortly after, usually within tens of milliseconds.

In Raft, a change is committed, the leader applies it, and every follower applies it soon after. Fine, right? But what if a user creates a collection and, the moment the success response arrives, sends a request that reads or changes it, and that request lands on a follower that hasn't applied it yet? We spent a good part of a year finding the places that were assumed otherwise, which would then trigger an "shard not found" or "class not found" error for a collection that definitely existed. The fix is a simple contract, and how it applies depends on the request:

* **Writes carry a version.** Every schema change has a version: its position in the Raft log (the log index). Requests between nodes carry the version the sender saw, and the receiver waits until it has applied that version. That usually takes tens of milliseconds, and Weaviate does it by default.
* **Collection definitions come from the leader.** When a node needs a collection's definition to serve a data request, it asks the leader by default (COLLECTION\_RETRIEVAL\_STRATEGY=LeaderOnly). That's the strongly consistent choice, and it isn't free: every such request becomes a round trip to the leader, and the leader can become the bottleneck. If your schema rarely changes, LeaderOnMismatch only asks the leader for version numbers and fetches the full definition when its own copy is out of date, and LocalOnly never asks and accepts being slightly behind. If your code makes frequent automated schema changes and uses them straight away, keep the default. There's no free lunch: pick your poison between strong consistency and a busier leader.
* **Schema reads ask the leader too.** Reading the schema through the API goes to the leader by default (GET /v1/schema, with the consistency header defaulting to true). If a slightly stale answer is fine, set it to false and the node answers from its local copy.

Asking the leader is safe. But the leader is one node, which brings us to the next section.

 ![](./img/image-4.png)

##

## Workload pressure destabilizes consensus: nodes are suffocating and getting voted out \[HELP\!\]

*Fallacy: Bandwidth is infinite · Transport cost is zero*

Raft applies log entries one at a time, in order. For each committed entry, Raft calls a function we implement, called \`Apply\`, which updates the node's local state. There's also exactly one leader. Both of these design choices have implications for performance., and there's exactly one leader. There are two easy ways to break that.

 ![](./img/image-5.png)

**Do something slow inside \`Apply\`.** Anything slow there stalls every change queued behind it. One bug left \`Apply\` waiting forever on a lock. Heartbeats kept flowing, so nobody called an election: schema changes just queued up and never returned. And when the stuck node was replaced, the next leader could hit the same race, because every node applies the same log. A bug in apply never stays on one node. The rule: nothing slow happens inside \`Apply\`. Write a transitional state through Raft, do the heavy work in the background, and then write the final state through the leader.

**Hammer the leader.** Heavy imports, queries, reindexing or any other heavy workload already squeeze CPU, memory and the network. When heartbeats arrive late, followers decide the leader is dead and start an election. In an undersized cluster, that turns into round-robin elections. Add a hot path that asks the leader something on every request, and you've built a single point of failure on purpose. Every one of those questions is a network round trip, and the leader pays for all of them. When our distributed task manager started recording progress through Raft, it capped how often each unit can write instead of writing on every step.

### How we mitigated leadership instability

**Relax the heartbeats.** We're not the first to hit this; Consul and Nomad hit it on the same library. The [Consul docs](https://developer.hashicorp.com/consul/docs/reference/architecture/server) say it plainly: "Leadership instability can also be caused by under-provisioned CPU resources." In a [Consul issue](https://github.com/hashicorp/consul/issues/1969) about constant re-elections, a HashiCorp engineer explained that they tuned the default on "a t2.micro out of CPU credits". On the HashiCorp forum, a [Nomad user](https://discuss.hashicorp.com/t/nomad-server-leader-change-per-minute-when-high-workload/23395) watched leadership change every minute or two under a load test while average CPU looked fine. Consul's answer is raft\_multiplier, which scales the heartbeat, election and leader-lease timeouts. Its default is 5, and it recommends 1 only on dedicated, well-provisioned servers.

Our Raft doesn't get dedicated servers: it shares every node with the database doing imports and vector indexing. So we borrowed the idea: we added RAFT\_TIMEOUTS\_MULTIPLIER, and since 1.34 it defaults to 5, so heavily loaded clusters get relaxed timeouts out of the box:

A follower now waits at least 5 seconds without hearing from the leader before calling an election, instead of 1\. The price is that a leader that really died takes a few seconds longer to replace. We'll take a slow, rare failover over a fast, constant one.

Raft's capacity is finite. Treat the leader like a shared database, not a free function call.

## Replay deletes the wrong collection's files: history repeats itself

*Fallacy: A ninth one, not on Sun's list  (Every command runs exactly once)*

Sun's list stops at eight, but we found a ninth the hard way: don’t assume a command in the Raft logruns only once. It may replay commands when a node starts up.

At startup a node rebuilds its state by replaying the Raft log. The schema lives in memory, so rebuilding it from the log is deterministic and always safe. The data lives on disk, and that's where it gets exciting.

Picture this log: create Books, delete Books, create Books again with new data inside. Replay it line by line with side effects, and the old "delete Books" happily wipes the new Books. (We happily caught this one in testing, not in production.)

The fix: on startup, each node takes the last command in its local log (or its latest snapshot) as the point its storage already reflects. It replays everything up to there into memory only, rebuilds storage from that schema, and applies newer entries to disk as usual.

 ![](./img/image-6.png)

There's a related trap. Raft doesn't care whether an \`Apply\` operation succeeded: once an entry is committed, it moves on. If a follower fails to apply it to storage, only that follower knows, and users only ever see the leader's errors. That's how we met **zombie tenants**: tenants switched off in the schema that came back to life, and empty shards that appeared on nodes that didn’t own them. The cause was  code paths that should only look at a shard created or activated instead.

 We closed those paths one by one. Reads served for other nodes never create shards, background jobs and internal lookups no longer wake switched-off tenants, and writes are routed only to the nodes the schema assigns. Every node also exports how far it has applied the log, so a node that falls behind shows up on a dashboard instead of in a support ticket.

Snapshots are part of startup too. Once the log passes 8,192 entries (the default; user can change it), Raft compacts it into a snapshot, and a restarting node loads that snapshot first. When RBAC moved into Raft, snapshots kept saving only the schema. Roles lived in the log but not in the snapshot, so once old entries were compacted away, a node rebuilt from a snapshot came back without them. Dev clusters rarely get that far. Anything you put into Raft needs a test for snapshot and restore, not just for \`Apply\`. Snapshot and Restore are two of the three methods of the FSM interface, and they deserve the same respect as Apply.

## Cross-cluster Raft traffic after an IP swap: wrong cluster, right IP \[who are you?\]

*Fallacy: Topology doesn't change · The network is secure · There is one administrator*

Take two clusters that share one pool of dynamic IPs. Two nodes from different clusters restart at the same time and swap IPs. Raft knows its peers by address, which is like recognising your friends by the chair they sit in. It cheerfully keeps talking to the old IP, which now belongs to a node in someone else's cluster. Nothing about a TCP connection says "wrong cluster".

![](./img/image-7.png)



Weaviate also runs [memberlist](https://github.com/hashicorp/memberlist), a gossip protocol that tracks which nodes are alive and where
they are right now.

Our first fix had Weaviate hand Raft a deliberately invalid address for any peer that memberlist didn't know, so it would never dial a stale IP. That caused its own trouble during rollouts, so we removed it once mTLS was in place. Today, mTLS in our cloud's network layer, outside Weaviate, refuses connections between clusters. If you self-host several clusters on a shared network, you need an equivalent control.

You also aren't the only administrator. In another case, someone reconfigured a load balancer, a hard-coded address changed, and the Raft configuration ended up listing members that were no longer reachable. There weren't enough voters to elect a leader. While a quorum still exists, wiping a broken node's Raft data and letting the leader refill it is safe. Without a quorum, recovery is manual. Use static addresses, or a separate network per cluster.

An IP address by itself is not an identity.

## Rolling updates without losing the cluster: two versions walk into the same log

*Fallacy: The network is homogeneous*

During a rolling update your cluster is bilingual. Old and new nodes share one Raft log, and after a downgrade the old version has to read what the new one wrote. So Raft commands can grow but never change. Each one is a protobuf envelope, mostly with a JSON payload inside: adding a field is fine, while removing, renaming or reusing one breaks the rollout.

 ![](./img/image-8.png)

Unit tests don't prove much here. The real test is upgrades, downgrades and rolling restarts in our chaos pipeline. If a Raft change passes those, we believe it. Still, backward compatibility is a must, and it's hard: be careful with every change to what goes into the Raft log. In effect, you keep a record of every version's format and what it can read, either in your code or in metadata stored in the log itself. We're planning more work here, so that nodes in a cluster know which versions their peers are running.

## What one log made possible: everybody on the Raft

Fallacy: none, for once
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

Distributed systems are hard and full of unknown unknowns. Raft is a great tool for building them, but it's not a silver bullet: use it wisely, and know its pitfalls and edge cases. Running Weaviate on Raft has been quite a journey, for the team and for me personally, and the learning never stops.

The good news is that the hard lessons are getting easier to learn early. AI is making formal methods such as TLA+ far more practical. Our friends at Antithesis, for example, used AI, TLA+ and their own testing platform to [verify formal models of two Raft implementations](https://antithesis.com/blog/2026/verifying-formal-models/), including HashiCorp's Raft, the library Weaviate uses. They found bugs in both, some of them new. So even the layer underneath us is code written by people, with its own assumptions. Raft's promise holds on paper. Everything between that promise and your disk is yours to test.

Test as if every fallacy on Sun's list will come true, because sooner or later each one does. Then build so that when it happens, your users never notice.
