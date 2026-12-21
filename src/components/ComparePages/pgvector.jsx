import React from "react";
import Link from "@docusaurus/Link";
import benchmarks from "./benchmarks";
const page = {
  competitor: "pgvector",
  competitorType: "PostgreSQL extension for vector similarity search",
  analyticsPage: "compare-pgvector",
  canonicalUrl: "https://weaviate.io/compare/weaviate-vs-pgvector",
  ogTitle: "Weaviate vs pgvector",
  metaTitle: "Weaviate vs pgvector: Vector Database Comparison",
  metaDescription:
    "Compare Weaviate and pgvector for vector search, filtering, hybrid retrieval, scaling, and AI applications.",
  subtitle:
    "pgvector adds vector similarity search to PostgreSQL; Weaviate is a dedicated AI database for vector search, hybrid retrieval, and model-powered applications.",
  path: "/compare/weaviate-vs-pgvector",
  cardDescription: "Compare a dedicated AI database with PostgreSQL vector search for your application and scaling needs.",
  heroIllustration: "/img/site/2026/Weaviate-vs-pg-bg-hero.svg",
  logo: "/img/site/2026/pgvector-icon.svg",
  showBenchmarks: true,
  benchmarks: {
    ...benchmarks,
    rows: benchmarks.rows.map(([title, subtitle, stat, caption], index) => [
      title, subtitle, stat, index === 1 ? "faster p99 under live updates" : caption,
    ]),
    note: "These benchmark results compare Weaviate with OpenSearch, not pgvector.",
  },
  chooseWeaviate: [
    "Vector search is the core of your product, not a side feature",
    "You want hybrid search (keywords + meaning) in one query",
    "Your data outgrows a single server and needs to scale out",
    "You serve many tenants, each with isolated data",
    "You want vectorization and RAG built in, not bolted on",
  ],
  chooseCompetitor: [
    "You already run Postgres and want vectors next to your data",
    "You need transactions and SQL joins across vectors and tables",
    "Your dataset fits comfortably on one Postgres server",
    "Vector search is one feature among many in your app",
    "Your team prefers SQL and fewer systems to run",
  ],
  comparisonRows: [
    {
      capability: "Data storage",
      weaviate: "Objects, metadata, and vectors stored together.",
      other: "Vectors stored alongside relational data in PostgreSQL tables.",
    },
    {
      capability: "Vector indexes and scale",
      weaviate: "HNSW, flat, dynamic, and HFresh.",
      other:
        "Exact search by default; approximate HNSW and IVFFlat indexes available.",
    },
    {
      capability: "Hybrid search",
      weaviate: "Combine vector and BM25F keyword search in one query.",
      other:
        "Compose keyword and vector scoring in SQL; no single built-in hybrid search API.",
    },
    {
      capability: "Filtering",
      weaviate: "Structured filters work with vector search.",
      other: "Use SQL filters; measure filtered ANN recall and query performance.",
    },
    {
      capability: "Multi-tenancy",
      weaviate: "Tenant isolation is a database feature.",
      other:
        "Implement tenant boundaries with PostgreSQL schemas, tables, or row-level controls.",
    },
    {
      capability: "Vectorizers and models",
      weaviate:
        "Integrations for vectorization, reranking, and generative models.",
      other: "Bring model workflows through your application or other services.",
    },
    {
      capability: "RAG and agents",
      weaviate: (
        <>
          Generative search integrations;{" "}
          <Link to="/product/query-agent">Query Agent</Link> supports
          natural-language queries.
        </>
      ),
      other: "Typically built in the application or another service.",
    },
    {
      capability: "Compression",
      weaviate: (
        <a href="https://docs.weaviate.io/weaviate/configuration/compression">
          Product (PQ), binary (BQ), scalar (SQ) and rotational (RQ) quantization.
        </a>
      ),
      other:
        "Half-precision (halfvec), binary quantization (bit) and sparse vectors (sparsevec); tune for recall vs. memory.",
    },
    {
      capability: "Scaling and replication",
      weaviate: "Sharding, replication, and cluster deployment options.",
      other: "Scale and replicate as part of your PostgreSQL architecture.",
    },
    {
      capability: "Deployment",
      weaviate: (
        <>
          Fully managed Weaviate Cloud (Shared or Dedicated), or self-managed
          with <Link to="/community-edition">Community Edition</Link> (open
          source), <Link to="/enterprise-edition">Enterprise Edition</Link> or{" "}
          <Link to="/platform-edition">Platform Edition</Link>. See{" "}
          <Link to="/deployment">deployment options</Link>.
        </>
      ),
      other:
        "Self-managed PostgreSQL, or most managed Postgres services (e.g. Amazon RDS, Cloud SQL, Azure, Supabase).",
    },
    {
      capability: "Operations and license",
      weaviate: "Dedicated database operations; BSD-3-Clause licensed.",
      other:
        "Keep vector data in PostgreSQL; pgvector uses the PostgreSQL License.",
    },
  ],
  sources: (
    <>
      pgvector supports exact and approximate search, with HNSW and IVFFlat
      indexes. Its documentation notes HNSW build-time and memory trade-offs.
      See the <a href="https://github.com/pgvector/pgvector">pgvector docs</a>{" "}
      and Weaviate’s <Link to="/hybrid-search">hybrid search</Link> and{" "}
      <a href="https://docs.weaviate.io/weaviate/concepts/vector-index">
        vector index documentation
      </a>
      .
    </>
  ),
  faqs: [
    {
      question: "Is pgvector good enough for production?",
      answer:
        "It can be. pgvector supports exact and approximate search; suitability depends on your data, query patterns, latency targets, and PostgreSQL capacity.",
    },
    {
      question: "When should I consider a pgvector alternative?",
      answer:
        "Consider a dedicated vector database when vector search, filtering, tenancy, or AI retrieval needs call for a separate system—or when benchmarks show PostgreSQL no longer fits.",
    },
    {
      question: "Does pgvector support hybrid search?",
      answer:
        "You can combine SQL-based keyword and vector scoring, but pgvector does not provide a single built-in hybrid search API like Weaviate’s.",
    },
    {
      question: "Can Weaviate work alongside Postgres?",
      answer:
        "Yes. Many teams keep PostgreSQL for transactional data. Weaviate stores your AI data (objects, metadata, and vectors) together, so you don't need to sync it from Postgres.",
    },
    {
      question: "How hard is it to migrate from pgvector?",
      answer:
        "It depends on your schema, SQL queries, and application code. Start with a representative table, import its vectors and metadata, then compare results.",
    },
    {
      question: "Is Weaviate open source?",
      answer:
        "Yes. Community Edition is BSD-3-Clause, with no time limits or usage caps. Managed Weaviate Cloud and other editions are also available.",
    },
  ],
};

export default page;
