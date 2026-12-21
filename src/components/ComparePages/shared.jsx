import React from "react";
import Link from "@docusaurus/Link";
import UseCasesV2 from "/src/components/Enterprise/UseCasesV2";
import styles from "./styles.module.scss";

const img = "/img/site/2026/";

export function LogoTile({ page }) {
  return (
    <span className={styles.logoTile} aria-hidden="true">
      <img src={page ? page.logo : `${img}weaviate-compare-icon.svg`} alt="" />
    </span>
  );
}

export function Eyebrow({ children }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function Hero({ page }) {
  const track = (cta) => () => {
    if (page && typeof window.gtag === "function") {
      window.gtag("event", "compare_cta_click", {
        page: page.analyticsPage, position: "hero", cta,
      });
    }
  };
  return (
    <section className={`${styles.hero} ${!page ? styles.indexHero : ""}`}>
      <div className={`container ${styles.split}`}>
        <div>
          {!page && <Eyebrow>Compare</Eyebrow>}
          <h1>{page ? <><span>Weaviate</span><br />vs {page.competitor}</> : <>Compare <span>Weaviate</span></>}</h1>
          <p>{page ? page.subtitle : "Explore how Weaviate compares with the tools you use to build search and AI applications."}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="https://console.weaviate.io/signup" onClick={track("start-free")}>{page ? "Get started" : "Get started with Weaviate Cloud"}</a>
            <Link className={styles.secondary} to="/contact" onClick={track("talk-to-team")}>Talk to our team</Link>
          </div>
        </div>
        <img className={styles.heroArt} src={page ? page.heroIllustration : `${img}compare-bg-hero.svg`} alt="" aria-hidden="true" />
      </div>
    </section>
  );
}

const benefits = [
  ["Hybrid search built in", <>Combine <Link to="/hybrid-search">vector and keyword search</Link> in one query.</>],
  ["Multi-tenancy from day one", "Keep each customer's data separate as you grow."],
  ["Open source or fully managed", "Run it yourself under BSD-3, or let us run it on Weaviate Cloud."],
  ["Ready for production", "Replication and role-based access control, with Weaviate Cloud audited for SOC 2 Type II."],
  ["Ask your data questions", <>The <Link to="/product/query-agent">Query Agent</Link> turns plain-language questions into database operations, with 1,000 free requests a month.</>],
  ["Free to start", <>A <Link to="/pricing">free Weaviate Cloud database</Link> with 100,000 objects and no credit card.</>],
];

export function Benefits({ showEyebrow = true }) {
  return (
    <section className={styles.section}>
      <div className="container">
        {showEyebrow && <Eyebrow>Why Weaviate</Eyebrow>}
        <h2>Why teams move to Weaviate</h2>
        <div className={styles.benefitGrid}>
          {benefits.map(([title, body], i) => (
            <article className={styles.card} key={title}>
              <div className={styles.cardHeading}>
                <img src={`${img}weaviate-migration-bottom-step-0${i + 1}.svg`} alt="" />
                <h3>{title}</h3>
              </div>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const benchmarkIcons = [
  <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></>,
  <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
  <><path d="M4.2 17a8 8 0 1 1 15.6 0" /><path d="m12 13 4-4M7 17h10" /><circle cx="12" cy="13" r="1" /></>,
  <><circle cx="12" cy="13" r="7" /><path d="M12 9v4l2.5 2M9 2h6M12 2v4M17.5 6.5l1.5-1.5" /></>,
  <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7" /></>,
  <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />,
];

export function Benchmarks({ benchmark, heading = benchmark.heading, paragraphs = benchmark.paragraphs }) {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.benchmarkLayout}`}>
        <div className={styles.benchmarkCopy}>
          <Eyebrow>Benchmarks</Eyebrow>
          <h2>{heading}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link className={styles.benchmarkLink} to={benchmark.link}>Go to Benchmarks →</Link>
        </div>
        <div className={styles.benchmarkPanel}>
          {benchmark.rows.map(([title, subtitle, stat, caption], i) => (
            <div className={styles.benchmarkRow} key={title}>
              <span className={styles.benchmarkIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{benchmarkIcons[i]}</svg>
              </span>
              <div><h3>{title}</h3><p>{subtitle}</p></div>
              <div className={styles.stat}><strong>{stat}</strong><span>{caption}</span></div>
            </div>
          ))}
          {benchmark.note && <p className={styles.benchmarkNote}>{benchmark.note}</p>}
        </div>
      </div>
    </section>
  );
}

export function Migration({ showImportDocs = true }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={`${styles.migration} ${styles.split}`}>
          <div>
            <Eyebrow>Migration process</Eyebrow>
            <h2>How to migrate to Weaviate</h2>
            <p>Move your data to Weaviate in 3 steps. Our Migration Service handles schema mapping, data transfer and validation, with minimal downtime.{showImportDocs && <> Explore the <a href="https://docs.weaviate.io/weaviate/manage-data/import">data import docs</a> to learn more.</>}</p>
            <ol className={styles.steps}>
              {["Start with one collection", "Compare search results", "Move your traffic"].map((step, i) => (
                <li key={step}><img src={`${img}weaviate-migration-26-steps-icon-0${i + 1}.svg`} alt="" />{step}</li>
              ))}
            </ol>
            <Link to="/migrate">Start Migrating to Weaviate now →</Link>
          </div>
          <img
            className={styles.diagram}
            src={`${img}how-to-migrate-compare.svg`}
            alt="The Weaviate Migration Service maps source IDs, document text, topics and embeddings to Weaviate IDs, properties and vectors."
          />
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  return <UseCasesV2 compare />;
}
