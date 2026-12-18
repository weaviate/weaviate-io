const opensearch = {
  slug: "opensearch",
  competitor: {
    name: "OpenSearch",
    color: "#6E6A93",
    pillBg: "#2B2940",
  },
  seo: {
    title: "Weaviate vs OpenSearch benchmark",
    description:
      "Compare Weaviate and OpenSearch on live vector search, updates, freshness, throughput, and bulk loading.",
    ogImage: "og/website/benchmarks-opensearch.png",
  },
  hero: {
    eyebrow: "BENCHMARKS",
    title: "Weaviate vs OpenSearch at 100M vectors, under live updates",
    intro:
      "We replayed a large e-commerce platform's busiest production day against both engines: 100M objects, filtered vector search, and up to 6,738 updates per second. Same data, same traffic, minute for minute.",
    stats: [
      { icon: "benchmark-icon-01", iconAvailable: true, value: "0.86 s", label: "p99 search while updating", title: "Your data changes all day", subtitle: "Prices, stock, reviews, user content" },
      { icon: "benchmark-icon-02", iconAvailable: true, value: "31–43×", label: "faster p99 than OpenSearch", title: "Search stays fast during updates", subtitle: "Not just when the index is idle" },
      { icon: "benchmark-icon-03", iconAvailable: true, value: "22×", label: "lower P99 latency at 100 threads", title: "Latency stays flat as queries pile up", subtitle: "Booking.com's own test, ~100M objects" },
      { icon: "benchmark-icon-04", iconAvailable: true, value: "0.021 s", label: "median, vs. 10.3 s", title: "Changes are searchable in milliseconds", subtitle: "New and updated items show up at once" },
      { icon: "benchmark-icon-05", iconAvailable: true, value: "3.7 min", label: "to accept 100M objects", title: "Large loads and re-indexing are quick", subtitle: "Backfills, migrations, re-embedding" },
      { icon: "benchmark-icon-06", iconAvailable: true, value: "0 failed", label: "searches at 6,738 updates/s", title: "Spiky traffic doesn't break search", subtitle: "No write lockouts, 0 inserts rejected" },
    ],
    footnote:
      "Weaviate lab results, 26 Sep – 1 Oct 2026, vs. OpenSearch 3.7 configured like Amazon OpenSearch Service; concurrency result from Booking.com's published evaluation.",
  },
  results: {
    title: "Built for data that never sits still",
    intro:
      "Each result shows which workloads it matters for. Weaviate leads wherever data changes or load spikes; OpenSearch needs less hardware and, with one free setting, matches Weaviate's recall on the top 200 results.",
    rows: [
      { metric: "Search p99 while updating, top 200", method: "EQUAL HARDWARE", weaviate: "0.86 s", competitor: "27 s default · 37 s tuned", winner: "weaviate", workloads: ["E-commerce", "Recommendations"] },
      { metric: "Searches failed at peak load", method: "EQUAL HARDWARE", weaviate: "0 of 3,037", competitor: "2,046–2,596 of 3,037", winner: "weaviate", workloads: ["E-commerce", "Recommendations"] },
      { metric: "Time until an update is searchable", method: "AS DEPLOYED", weaviate: "0.021 s", competitor: "10.3 s", winner: "weaviate", workloads: ["E-commerce", "RAG on live content"] },
      { metric: "Writes during a traffic peak", method: "AS DEPLOYED", weaviate: "No lockout", competitor: "Blocked at defaults", winner: "weaviate", workloads: ["E-commerce", "Migrations"] },
      { metric: "Query throughput, 100 threads", method: "BOOKING.COM TEST", weaviate: "1,983 / s", competitor: "228 / s", winner: "weaviate", workloads: ["Recommendations"] },
      { metric: "Time to load 100M objects", method: "AS DEPLOYED", weaviate: "3.7 min", competitor: "27–73 min", winner: "weaviate", workloads: ["Migrations"] },
      { metric: "Top update rate served (stress test)", method: "AS DEPLOYED", weaviate: "5,438 / s", competitor: "1,994–2,620 / s", winner: "weaviate", workloads: ["Migrations"] },
      { metric: "Recall, top 1,000 results", method: "EQUAL HARDWARE", weaviate: "0.922", competitor: "0.829 default · 0.907 tuned", winner: "weaviate", workloads: ["Deep retrieval"] },
      { metric: "Recall, top 200 results", method: "EQUAL HARDWARE", weaviate: "0.908", competitor: "0.833 default · 0.911 tuned", winner: "competitor", workloads: ["Tuned top-200 search"] },
      { metric: "Hardware used", method: "AS DEPLOYED", weaviate: "108 vCPU · 1,440 GiB", competitor: "48 vCPU · 384 GiB", winner: "competitor", workloads: ["Static archive"] },
      { metric: "Memory per vector", method: "LAB MEASUREMENT", weaviate: "530 B", competitor: "439 B (≈1.2× less)", winner: "competitor", workloads: ["Static archive"] },
    ],
    workloads: {
      columns: [
        { title: "E-commerce", subtitle: "Catalogs change all day" },
        { title: "Recommendations", subtitle: "High concurrency" },
        { title: "RAG on live content", subtitle: "Instant retrieval" },
        { title: "Migrations", subtitle: "Backfills, re-indexing" },
        { title: "Deep retrieval", subtitle: "Top-1,000 re-ranking" },
        { title: "Static archive", subtitle: "Batch updates" },
      ],
      weaviate: [3, 3, 3, 3, 3, 2],
      competitor: [1, 1, 2, 1, 2, 3],
    },
    footnote:
      "'Equal hardware': both engines on 48 vCPU, 384 GiB. 'As deployed': Weaviate on the platform's node shape (108 vCPU), OpenSearch on the layout AWS's sizing guidance picks (48 vCPU). 'Booking.com test': Booking.com's own evaluation. Lab runs, 26 Sep – 1 Oct 2026, OpenSearch 3.7 configured like Amazon OpenSearch Service.",
  },
  sections: [
    {
      id: "performance",
      navLabel: "Performance & Scalability",
      eyebrow: "PERFORMANCE & SCALABILITY · INDEPENDENT BENCHMARK",
      badge: "Run by Booking.com",
      title: "8.6× greater throughput than OpenSearch at scale",
      highlight: "8.6×",
      intro:
        "Booking.com outgrew its OpenSearch vector backend as datasets reached hundreds of millions of embeddings. Its ML team benchmarked several vector databases on 100M embeddings and chose Weaviate for the most consistent performance across their scenarios. We helped tune Weaviate and had no control over the OpenSearch setup.",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "8.6×", label: "More throughput at 100 threads", detail: "1,983 vs. 228 reads per second" },
            { value: "22×", label: "Lower P99 latency, 100 threads", detail: "70 ms vs. 1,559 ms" },
            { value: "~40%", label: "Lower usage cost", detail: "Compute and memory, same recall" },
            { value: "~0.99", label: "Recall target, both engines", detail: "Tuned to comparable recall" },
          ],
        },
        {
          type: "testimonial",
          quote:
            "The goal was not to identify the system with the best marketing numbers, but the one that behaves most reliably under our conditions.",
          name: "Başak Tuğçe Eskili",
          role: "Machine Learning Engineer | MLOps at Booking.com",
          image: "booking-eng-benhmarks.png",
          imageAvailable: true,
          linkLabel: 'Read the blog post: "How we selected the next vector database at Booking.com"',
          href: "",
        },
        {
          type: "chartPair",
          charts: [
            {
              type: "bar",
              title: "Throughput at 100 threads",
              better: "Higher is better",
              subtitle: "Reads per second",
              max: 2000,
              step: 500,
              categories: [
                { label: "Read", values: [{ series: "competitor", value: 228 }, { series: "weaviate", value: 1983 }] },
                { label: "Read + Write", values: [{ series: "competitor", value: 230 }, { series: "weaviate", value: 1949 }] },
              ],
            },
            {
              type: "bar",
              title: "P99 latency at 100 threads",
              better: "Lower is better",
              subtitle: "Milliseconds",
              max: 1600,
              step: 400,
              categories: [
                { label: "Read", values: [{ series: "competitor", value: 1559 }, { series: "weaviate", value: 70 }] },
                { label: "Read + Write", values: [{ series: "competitor", value: 1424 }, { series: "weaviate", value: 65 }] },
              ],
            },
          ],
        },
        {
          type: "lineChart",
          title: "Throughput as concurrency grows",
          better: "Higher is better",
          subtitle: "Reads per second, read workload",
          points: [
            { label: "5", weaviate: 155, competitor: 103 },
            { label: "50", weaviate: 1248, competitor: 227 },
            { label: "100", weaviate: 1983, competitor: 228 },
          ],
        },
        {
          type: "specStrip",
          items: [
            { label: "DATASET", value: "100M Amazon Reviews 2023" },
            { label: "MODEL", value: "all-MiniLM-L6-v2" },
            { label: "WORKLOADS", value: "Full, filtered, mixed (~20% writes)" },
            { label: "CONCURRENCY", value: "5 · 50 · 100 threads" },
          ],
          footnote:
            "Source: Booking.com ML & DS blog, 11 Aug 2026. Hardware per our records: Weaviate 1 TB, 44–115 vCPU (auto-scaled); OpenSearch 1.1 TB, 244 vCPU (static).",
        },
      ],
    },
    {
      id: "search-under-updates",
      navLabel: "Search Under Updates",
      eyebrow: "SEARCH UNDER UPDATES",
      badge: "Equal hardware",
      title: "31× faster search while data is changing",
      highlight: "31×",
      intro:
        "On identical hardware, during the busiest hour of updates, Weaviate's slowest 1% of searches took 0.86 s. OpenSearch took 27 s at default settings and 37 s tuned. At the peak, OpenSearch failed most searches.",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "0.86 s", label: "Search p99, top 200", detail: "vs. 27 s default, 37 s tuned" },
            { value: "1.22 s", label: "Search p99, top 1,000", detail: "vs. 28 s default, 52 s tuned" },
            { value: "0%", label: "Searches failed at peak", detail: "vs. 67% default, 85% tuned" },
            { value: "0.922", label: "Recall, top 1,000", detail: "vs. 0.829 default, 0.907 tuned" },
          ],
        },
        {
          type: "chartPair",
          charts: [
            {
              type: "hbar",
              title: "Search p99, busiest hour",
              better: "Lower is better",
              subtitle: "Top 200, seconds, log scale",
              scale: "log",
              min: 0.1,
              max: 100,
              ticks: [0.1, 1, 10, 100],
              unit: "s",
              rows: [
                { series: "competitor", variant: "tuned", value: 37 },
                { series: "competitor", variant: "default", value: 27 },
                { series: "weaviate", label: "Weaviate 1.39.7", value: 0.86, emphasize: true },
              ],
            },
            {
              type: "hbar",
              title: "Searches failed at peak",
              better: "Lower is better",
              subtitle: "Share of 3,037 searches",
              min: 0,
              max: 100,
              step: 25,
              unit: "%",
              rows: [
                { series: "competitor", variant: "tuned", value: 85 },
                { series: "competitor", variant: "default", value: 67 },
                { series: "weaviate", label: "Weaviate 1.39.7", value: 0, emphasize: true },
              ],
            },
          ],
        },
        {
          type: "specStrip",
          items: [
            { label: "BOTH ENGINES", value: "48 vCPU · 384 GiB" },
            { label: "DISK", value: "60,000 reads/s each" },
            { label: "BUSIEST HOUR", value: "~1,790 updates/s" },
            { label: "PEAK", value: "6,738 updates/s for 9 min" },
          ],
          footnote:
            "Tuned OpenSearch: k-NN memory limit raised to 60% and ef_search 1,000 (10× more candidates per search). Both are free settings.",
        },
      ],
    },
    {
      id: "freshness",
      navLabel: "Freshness & Writes",
      eyebrow: "FRESHNESS & WRITES",
      badge: "As deployed",
      title: "490× faster from update to search result",
      highlight: "490×",
      intro:
        "A changed product showed up in Weaviate's search results in 21 ms at the median. OpenSearch took 10.3 s, the minimum refresh interval of the OR2 instances it ran on. Weaviate also kept accepting writes at every load.",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "0.021 s", label: "Update searchable, median", detail: "vs. 10.3 s for OpenSearch" },
            { value: "0.29 s", label: "Update searchable, p99", detail: "vs. 61 s for OpenSearch" },
            { value: "0", label: "Write lockouts", detail: "OpenSearch locked at defaults" },
            { value: "5,438/s", label: "Top update rate served", detail: "vs. 1,994–2,620/s, stress test" },
          ],
        },
        {
          type: "chartPair",
          charts: [
            {
              type: "bar",
              title: "Time until an update is searchable",
              better: "Lower is better",
              subtitle: "Seconds",
              max: 70,
              step: 10,
              categories: [
                { label: "Median (p50)", values: [{ series: "competitor", value: 10.3 }, { series: "weaviate", value: 0.021 }] },
                { label: "Slowest 1% (p99)", values: [{ series: "competitor", value: 61 }, { series: "weaviate", value: 0.294 }] },
              ],
            },
            {
              type: "hbar",
              title: "Top update rate served",
              better: "Higher is better",
              subtitle: "Updates per second, stress test",
              min: 0,
              max: 6000,
              step: 2000,
              unit: "/s",
              rows: [
                { series: "competitor", variant: "1-bit", value: 2620 },
                { series: "competitor", variant: "PQ", value: 1994 },
                { series: "weaviate", label: "Weaviate 1.38.16", value: 5438, emphasize: true },
              ],
            },
          ],
        },
        {
          type: "callout",
          title: "Why OpenSearch stopped accepting writes",
          body:
            "At default settings, constant updates filled OpenSearch's vector-graph memory until its k-NN memory guard tripped at the peak. From then on every update and insert failed (388,770 updates refused, 9,090 of 9,090 inserts failed) until an operator cleared the cache by hand. Raising the memory limit to 60% avoided it for the hour measured. Whether that holds over a full day was not tested.",
        },
        {
          type: "specStrip",
          items: [
            { label: "WEAVIATE", value: "4 nodes · 108 vCPU · 1,440 GiB" },
            { label: "OPENSEARCH PQ", value: "3 data nodes · 48 vCPU · 384 GiB" },
            { label: "OPENSEARCH 1-BIT", value: "9 data nodes · 36 vCPU · 288 GiB" },
            { label: "FRESHNESS", value: "OR2 refresh floor: 10 s" },
          ],
        },
      ],
    },
    {
      id: "bulk-loading",
      navLabel: "Bulk Loading",
      eyebrow: "BULK LOADING",
      badge: "As deployed",
      title: "7× faster to load 100 million objects",
      highlight: "7×",
      intro:
        "Weaviate accepted all 100M objects 3.7 minutes after the embedding feed finished, with no rejected writes. OpenSearch took 27–73 minutes and pushed back 13–20 million writes while its replicas caught up.",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "3.7 min", label: "To accept 100M objects", detail: "vs. 27.4 min (PQ), 73.1 min (1-bit)" },
            { value: "~7 min", label: "Until fully indexed", detail: "vs. ~35 min (PQ), ~80 min (1-bit)" },
            { value: "0", label: "Writes rejected", detail: "vs. 20.5M (PQ), 13.1M (1-bit)" },
            { value: "0", label: "Objects lost", detail: "Same for both engines" },
          ],
        },
        {
          type: "chartPair",
          charts: [
            {
              type: "hbar",
              title: "Time to accept 100M objects",
              better: "Lower is better",
              subtitle: "Minutes after the feed finished",
              min: 0,
              max: 80,
              step: 20,
              unit: " min",
              rows: [
                { series: "competitor", variant: "1-bit", value: 73.1 },
                { series: "competitor", variant: "PQ", value: 27.4 },
                { series: "weaviate", label: "Weaviate 1.38.16", value: 3.7, emphasize: true },
              ],
            },
            {
              type: "hbar",
              title: "Writes rejected and retried",
              better: "Lower is better",
              subtitle: "Millions, HTTP 429",
              min: 0,
              max: 25,
              step: 5,
              unit: "M",
              rows: [
                { series: "competitor", variant: "1-bit", value: 13.1 },
                { series: "competitor", variant: "PQ", value: 20.5 },
                { series: "weaviate", label: "Weaviate 1.38.16", value: 0, emphasize: true },
              ],
            },
          ],
        },
        {
          type: "footnote",
          text:
            "OpenSearch PQ also spent 16.5 min on single-threaded PQ training before its first write. Ingest peaked at 7,152/s for OpenSearch PQ vs. 6,192/s for Weaviate over 10 minutes.",
        },
      ],
    },
  ],
  methodology: {
    title: "Same data, same traffic, minute for minute",
    eyebrow: "HOW WE TESTED",
    columns: [
      { title: "The data", points: ["100M public product and review texts", "1,024-dim Cohere embed-multilingual-v3.0", "Exact ground truth for 1,201 queries"] },
      { title: "The traffic", points: ["Busiest production day, compressed 8×", "Updates, deletes, inserts, filtered search", "Two-pass search: top 200, then top 1,000"] },
      { title: "The engines", points: ["Weaviate 1.38.16 and 1.39.7, PQ compression", "OpenSearch 3.7 configured like Amazon OpenSearch Service (OR2), sized per AWS guidance"] },
    ],
    footnote:
      "Both engines ran on AWS Graviton4 hosts, which flatters both. The OpenSearch emulation used a local filesystem instead of S3 for its remote store. Not tested: a full day at tuned settings, larger or local-NVMe OpenSearch layouts, and r7g nodes with a 1 s refresh interval.",
  },
  cta: {
    title: "Run this benchmark on your own workload",
    body: "We'll replay your production traffic against Weaviate and the engine you run today.",
    label: "Talk to an engineer",
    href: "/contact",
  },
};

export default opensearch;
