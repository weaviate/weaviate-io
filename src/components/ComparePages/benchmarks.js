const benchmarks = {
  heading: "Built for data that never sits still",
  link: "/case-studies/booking",
  paragraphs: [
    "Head-to-head tests on real production workloads. Same data, same traffic, and we publish where the other engine wins.",
    "If your index changes all day, search has to keep up. In our 100M-object benchmark, Weaviate stayed fast, fresh and available while updates ran.",
  ],
  rows: [
    ["Your data changes all day", "Prices, stock, reviews, user content", "0.86 s", "p99 search while updating"],
    ["Search stays fast during updates", "Not just when the index is idle", "31–43×", "faster p99 than OpenSearch"],
    ["Latency stays flat as queries pile up", "Booking.com's own test, ~100M objects", "22×", "lower P99 latency at 100 threads"],
    ["Changes are searchable in milliseconds", "New and updated items show up at once", "0.021 s", "median, vs. 10.3 s"],
    ["Large loads and re-indexing are quick", "Backfills, migrations, re-embedding", "3.7 min", "to accept 100M objects"],
    ["Spiky traffic doesn't break search", "No write lockouts, 0 inserts rejected", "0 failed", "searches at 6,738 updates/s"],
  ],
};

export default benchmarks;
