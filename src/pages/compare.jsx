import React from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import TrustedBy from "/src/components/Enterprise/TrustedBy";
import ContactForm from "/src/components/Contact/contactForm";
import ComparisonCards from "/src/components/ComparePages/ComparisonCards";
import benchmarks from "/src/components/ComparePages/benchmarks";
import { Hero, Migration, Benefits, Trust, Benchmarks } from "/src/components/ComparePages/shared";
import styles from "/src/components/ComparePages/styles.module.scss";

export default function ComparePage() {
  const title = "Compare Weaviate";
  const description =
    "Compare Weaviate with other vector search and database options to find the right fit for your AI application.";
  const canonical = "https://weaviate.io/compare";

  return (
    <Layout title="Compare Weaviate" description={description}>
      <Head>
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Weaviate" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://weaviate.io/og/default.jpg" />
      </Head>
      <main className={styles.page}>
        <Hero />
        <TrustedBy compare />
        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.visuallyHidden}>Compare Weaviate</h2>
            <ComparisonCards />
          </div>
        </section>
        <Migration showImportDocs={false} />
        <Benefits showEyebrow={false} />
        <Trust />
        <Benchmarks benchmark={benchmarks} />
        <ContactForm compare cloudSupport title="Talk to our team about your evaluation" description="Planning a larger migration? Talk to our team about your workloads, requirements, and timeline." />
      </main>
    </Layout>
  );
}
