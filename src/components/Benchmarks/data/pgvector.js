// Development-only template fixture; values are not measured benchmark results.
const pgvector = {
  slug: "pgvector-template-check",
  competitor: {
    name: "pgvector",
    color: "#D08A4A",
    pillBg: "#3A281B",
  },
  seo: {
    title: "Benchmark template validation",
    description: "Development-only placeholder data used to validate the benchmark template.",
    ogImage: "og/website/benchmarks.png",
  },
  hero: {
    eyebrow: "TEMPLATE VALIDATION",
    title: "Weaviate vs pgvector",
    intro: "Development-only placeholder data. This is not a benchmark result.",
    stats: [{ value: "placeholder", label: "Template validation only" }],
    footnote: "Placeholder values; not measured benchmark results.",
  },
  results: {
    title: "Placeholder comparison",
    intro: "Development-only template data.",
    rows: [
      { metric: "Placeholder metric", method: "TEST DATA", weaviate: "Weaviate placeholder", competitor: "pgvector placeholder", winner: "competitor", workloads: ["Template check"] },
    ],
    workloads: {
      columns: [
        { title: "Workload 1", subtitle: "Placeholder" },
        { title: "Workload 2", subtitle: "Placeholder" },
        { title: "Workload 3", subtitle: "Placeholder" },
        { title: "Workload 4", subtitle: "Placeholder" },
        { title: "Workload 5", subtitle: "Placeholder" },
        { title: "Workload 6", subtitle: "Placeholder" },
      ],
      weaviate: [3, 0, 1, 2, 1, 3],
      competitor: [0, 3, 2, 1, 3, 0],
    },
    footnote: "Development-only data.",
  },
  sections: [
    {
      id: "pgvector-stats-check",
      navLabel: "Stats check",
      eyebrow: "TEMPLATE VALIDATION",
      title: "Statistics block",
      highlight: "",
      intro: "Validates data-driven headings and stats.",
      blocks: [{ type: "stats", items: [{ value: "test", label: "Placeholder statistic", detail: "No measured result" }] }],
    },
    {
      id: "pgvector-chart-check",
      navLabel: "Chart check",
      eyebrow: "TEMPLATE VALIDATION",
      title: "Chart block",
      highlight: "",
      intro: "Validates dynamic competitor labels and chart colors.",
      blocks: [
        {
          type: "chartPair",
          charts: [
            {
              type: "bar",
              title: "Placeholder bar chart",
              better: "Test data",
              subtitle: "Placeholder units",
              max: 10,
              step: 5,
              categories: [{ label: "Test", values: [{ series: "competitor", value: 7 }, { series: "weaviate", value: 4 }] }],
            },
            {
              type: "hbar",
              title: "Placeholder horizontal chart",
              better: "Test data",
              subtitle: "Placeholder units",
              min: 0,
              max: 10,
              step: 5,
              rows: [{ series: "competitor", value: 7 }, { series: "weaviate", label: "Weaviate", value: 4 }],
            },
          ],
        },
      ],
    },
  ],
  methodology: {
    title: "Template validation",
    eyebrow: "TEST DATA",
    columns: [{ title: "Not a benchmark", points: ["Development-only placeholder content"] }],
    footnote: "Do not publish this data.",
  },
  cta: {
    title: "Template validation",
    body: "Development-only placeholder content.",
    label: "Contact",
    href: "/contact",
  },
};

export default pgvector;
