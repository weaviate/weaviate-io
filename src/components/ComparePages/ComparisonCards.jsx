import React from "react";
import Link from "@docusaurus/Link";
import opensearch from "./opensearch";
import pgvector from "./pgvector";
import { LogoTile } from "./shared";
import styles from "./styles.module.scss";

// TODO: Confirm whether the Chroma migration page should also appear here.
const competitors = [opensearch, pgvector];

export default function ComparisonCards() {
  return (
    <div className={styles.comparisonCards}>
      {competitors.map((page) => (
        <article className={styles.card} key={page.path}>
          <div className={styles.logoPair} aria-hidden="true">
            <LogoTile />
            <svg className={styles.bolt} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 2 3 14h7l-.5 8L21 10h-7z" />
            </svg>
            <LogoTile page={page} />
          </div>
          <h3>Weaviate vs {page.competitor}</h3>
          <p>{page.cardDescription}</p>
          <Link to={page.path}>Read the comparison →</Link>
        </article>
      ))}
    </div>
  );
}
