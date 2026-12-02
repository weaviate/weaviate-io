import React, { useState } from 'react';
import { ButtonContainer } from '../../../theme/Buttons';
import styles from './styles.module.scss';
import { LinkButton } from '/src/theme/Buttons';
import Link from '@docusaurus/Link';

export default function Details() {
  return (
    <div className={styles.bgCol}>
      <div className="container">
        <div className={styles.header}>
          <h2>RAG with Weaviate</h2>
          <p>
            Retrieval Augmented Generation (RAG) uses your own data to ground
            AI-generated content. Weaviate stores your documents, metadata, and
            vectors together, so you can retrieve relevant context for an LLM
            without syncing documents from a separate database. Vector and
            hybrid search, metadata filtering, and scalable infrastructure help
            you scale RAG applications as your data grows.
          </p>
        </div>
        <div className={styles.typeContainer}>
          <div className={styles.typeBox}>
            <div className={styles.typeIcon}>
              <div className={styles.homeIcon}></div>
              <h2>Keep data safe within your own environment</h2>
            </div>
            <div className={styles.typeText}>
              <p>
                Weaviate can be self-hosted, or we can host and manage it for
                you within your own VPC environment.
              </p>
            </div>
          </div>
          <div className={styles.typeBox}>
            <div className={styles.typeIcon}>
              <div className={`${styles.homeIcon} ${styles.search}`}></div>
              <h2>Quickly integrate and test different LLMs</h2>
            </div>
            <div className={styles.typeText}>
              <p>
                Connect to different LLMs with a single line of code. Iterate
                quickly as you find what suits your use case.
              </p>
            </div>
          </div>
          <div className={styles.typeBox}>
            <div className={styles.typeIcon}>
              <div className={`${styles.homeIcon} ${styles.scale}`}></div>
              <h2>Serve the best answers to your users </h2>
            </div>
            <div className={styles.typeText}>
              <p>
                Deliver accurate and contextual answers with powerful hybrid
                search under the hood.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.serviceBox}>
          <div className={styles.serviceText}>
            <span>Guide</span>

            <h2>Advanced RAG Techniques</h2>

            <p>
              A guide to help improve the performance of your
              Retrieval-Augmented Generation applications.
            </p>
            <div className={styles.buttons}>
              <Link
                className={styles.buttonGradient}
                to="/ebooks/advanced-rag-techniques"
              >
                Download Free eBook PDF
              </Link>
            </div>
          </div>

          <div className={styles.serviceImage}></div>
        </div>
      </div>
    </div>
  );
}
