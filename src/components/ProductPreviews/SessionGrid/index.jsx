import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.scss";

const PREVIEWS = [
  {
    id: "agentic-provisioning",
    label: "PREVIEW",
    title: "Agentic Provisioning - Databases",
    description:
      "Enable agents to provision and manage Weaviate Cloud databases, with human-in-the-loop authentication for sensitive actions.",
    graphic: "/img/site/2026/Agentic_Provisioning.svg",
    learnMoreHref: "",
  },
  {
    id: "model-eval",
    label: "PREVIEW",
    title: "Model Evaluation Tool",
    description:
      "Evaluate and compare embedding models using your own data and queries in Weaviate Cloud.",
    graphic: "/img/site/2026/Model_Evaluation_Tool.svg",
    learnMoreHref: "",
  },
  {
    id: "query-agent-research",
    label: "PREVIEW",
    title: "Query Agent Research Mode",
    description:
      "An async agent API for deep research tasks based on data stored in Weaviate Cloud.",
    graphic: "/img/site/2026/Query_Agent_Research_Mode.svg",
    learnMoreHref: "",
  },
];

const ABOUT_ITEMS = [
  "Previews are early-access features and may change based on feedback.",
  "Previews do not include SLAs and may have limited support while we iterate.",
  "We may contact preview users for feedback or short check-ins.",
];

export default function SessionsGrid() {
  return (
    <section id="previews" className={styles.wrap}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {PREVIEWS.map((p) => (
            <article key={p.id} id={`preview-${p.id}`} className={styles.card}>
              <div className={styles.previewHeader}>
                <div className={styles.pill}>{p.label}</div>
              </div>

              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.blurb}>{p.description}</p>

              <div className={styles.actions}>
                <a
                  className={styles.requestButton}
                  href="#register-interest"
                  onClick={(e) => {
                    e.preventDefault();

                    const url = new URL(window.location.href);
                    url.searchParams.set("preview", p.id);
                    url.hash = "register-interest";
                    window.history.pushState({}, "", url.toString());

                    requestAnimationFrame(() => {
                      document
                        .getElementById("register-interest")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    });

                    window.dispatchEvent(new Event("previewchange"));
                  }}
                >
                  Request early access
                </a>

                {p.learnMoreHref ? (
                  <a className={styles.learnMore} href={p.learnMoreHref}>
                    Learn more
                  </a>
                ) : null}
              </div>

              {p.graphic ? (
                <div className={styles.graphic}>
                  <img src={p.graphic} alt="" role="presentation" />
                </div>
              ) : null}
            </article>
          ))}
        </div>
        <div className={styles.aboutPanel} aria-label="About product previews">
          <h3 className={styles.aboutTitle}>About product previews</h3>
          <ul className={styles.aboutList}>
            {ABOUT_ITEMS.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
