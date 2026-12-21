import React, { useState } from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import TrustedBy from "/src/components/Enterprise/TrustedBy";
import opensearch from "./opensearch";
import pgvector from "./pgvector";
import { Hero, Eyebrow, LogoTile, Benchmarks, Benefits, Trust, Migration } from "./shared";
import styles from "./styles.module.scss";

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

function Choices({ page }) {
  const choices = [
    { title: "Weaviate", items: page.chooseWeaviate },
    { title: page.competitor, items: page.chooseCompetitor, page },
  ];
  return (
    <section className={styles.section}>
      <div className="container">
        <Eyebrow>Which should you choose?</Eyebrow>
        <h2>Match the engine to your workload</h2>
        <div className={`${styles.comparisonCards} ${styles.choiceCards}`}>
          {choices.map((choice) => (
            <article className={styles.card} key={choice.title}>
              <div className={styles.cardHeading}>
                <LogoTile page={choice.page} />
                <h3>Choose {choice.title} if…</h3>
              </div>
              <ul className={`${styles.checkList} ${choice.page ? styles.competitorChecks : ""}`}>
                {choice.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureTable({ page }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <Eyebrow>Compare</Eyebrow>
        <h2>Weaviate vs {page.competitor}: feature comparison</h2>
        <div className={styles.tableWrap} tabIndex="0" role="region" aria-label="Feature comparison table">
          <table>
            <thead><tr><th scope="col">Capability</th><th scope="col">Weaviate</th><th scope="col">{page.competitor}</th></tr></thead>
            <tbody>
              {page.comparisonRows.map(({ capability, weaviate, other }) => (
                <tr key={capability}><th scope="row">{capability}</th><td>{weaviate}</td><td>{other}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sources}>{page.sources}</p>
      </div>
    </section>
  );
}

function FAQ({ page }) {
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const related = [opensearch, pgvector].filter((item) => item.path !== page.path);
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.faqPanel}>
          <h2 className={styles.center}>{page.competitor} vs Weaviate FAQ</h2>
          <div className={styles.faq}>
            {page.faqs.map(({ question, answer }, index) => {
              const isOpen = expandedQuestion === index;
              return (
                <div className={styles.faqItem} key={question}>
                  <button type="button" aria-expanded={isOpen} aria-controls={`compare-faq-answer-${index}`} onClick={() => setExpandedQuestion(isOpen ? null : index)}>
                    <span>{question}</span><span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  <div id={`compare-faq-answer-${index}`} hidden={!isOpen}><p>{answer}</p></div>
                </div>
              );
            })}
          </div>
        </div>
        <p className={styles.faqLinks}>Explore {related.map((item) => <Link key={item.path} to={item.path}>Weaviate vs {item.competitor}</Link>)} and <Link to="/migrate-from-chroma">migrating from Chroma Cloud</Link>.</p>
      </div>
    </section>
  );
}

export default function ComparisonPage({ page }) {
  return (
    <Layout title={page.metaTitle} description={page.metaDescription}>
      <Head>
        <link rel="canonical" href={page.canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Weaviate" />
        <meta property="og:title" content={page.ogTitle} />
        <meta property="og:description" content={page.metaDescription} />
        <meta property="og:url" content={page.canonicalUrl} />
        <meta property="og:image" content="https://weaviate.io/og/default.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.ogTitle} />
        <meta name="twitter:description" content={page.metaDescription} />
        <meta name="twitter:image" content="https://weaviate.io/og/default.jpg" />
        <script type="application/ld+json">{JSON.stringify(faqSchema(page.faqs))}</script>
      </Head>
      <main className={styles.page}>
        <Hero page={page} />
        <TrustedBy compare />
        <Choices page={page} />
        <FeatureTable page={page} />
        {page.showBenchmarks && <Benchmarks benchmark={page.benchmarks} />}
        <Benefits showEyebrow={false} />
        <Trust />
        <Migration />
        <FAQ page={page} />
      </main>
    </Layout>
  );
}
