import opensearch from "./opensearch";

export const overview = {
  hero: {
    eyebrow: "BENCHMARKS",
    title: "Benchmarks",
    intro:
      "Head-to-head tests on real production workloads. Same data, same traffic, and we publish where the other engine wins.",
    introIsPlaceholder: true,
  },
  cards: [
    {
      competitor: opensearch.competitor,
      headline: "31× faster search while data is changing",
      stats: [
        { value: "0.86 s", label: "Search p99 during updates" },
        { value: "5,438/s", label: "Top update rate served" },
        { value: "3.7 min", label: "To load 100M objects" },
      ],
      date: "26 Sep – 1 Oct 2026",
      href: "/benchmarks/opensearch",
      linkLabel: "See full results →",
    },
    {
      competitor: { name: "pgvector" },
      status: "In progress",
      copy: "We're running the same production replay against pgvector. Results will be published here.",
      copyIsPlaceholder: true,
      stats: [],
      date: "",
      href: "",
      linkLabel: "",
    },
  ],
  principles: [
    { title: "Same data", body: "Same dataset and queries for each engine.", copyIsPlaceholder: true },
    { title: "Same traffic", body: "Replay production workloads side by side.", copyIsPlaceholder: true },
    { title: "Show the trade-offs", body: "Publish results where either engine leads.", copyIsPlaceholder: true },
  ],
};

export const ctaHref = "/contact";

export const overviewCta = {
  title: "Benchmark Weaviate on your own workload",
  body: "We'll replay your production traffic against Weaviate and the engine you run today.",
  label: "Talk to an engineer",
  href: ctaHref,
};
