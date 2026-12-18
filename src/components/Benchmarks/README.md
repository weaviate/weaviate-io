# Benchmark pages

## Add an engine comparison

1. Copy `data/opensearch.js` to `data/<engine>.js` and update its `slug`, `competitor`, SEO fields, result data, and section blocks.
2. Keep the data shape and block types compatible with `BenchmarkPage`; chart colors and engine labels come from `competitor`.
3. Add a thin page file at `src/pages/benchmarks/<engine>.jsx`:

   ```jsx
   import BenchmarkPage from "/src/components/Benchmarks/BenchmarkPage";
   import engine from "/src/components/Benchmarks/data/<engine>";
   export default () => <BenchmarkPage data={engine} />;
   ```

4. Add a comparison card for the engine in `data/index.js`. Use an empty `stats` array and omit its link while the benchmark is in progress.

Overview hero and principle copy marked with `introIsPlaceholder` or `copyIsPlaceholder` is awaiting approval. Update benchmark numbers, labels, and copy in the data files rather than the page components.
`data/pgvector.js` is an un-routed development fixture for checking the template with another competitor; it is not published benchmark data.

## Assets

Hero stat icons use `benchmark-icon-01.svg` through `benchmark-icon-06.svg` in `/static/img/site/2026/`. The Booking.com testimonial uses `booking-eng-benhmarks.png` in the same directory. Set `iconAvailable` on icon stats and `imageAvailable` on the testimonial to render supplied assets. Components resolve assets with `useBaseUrl`; decorative icons keep empty alt text and are hidden from assistive technology. Replace any remaining placeholder URLs in the relevant data files with approved destinations.
