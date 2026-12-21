import React, { useEffect, useState } from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.scss";

export default function ContactForm({
  title: requestedTitle,
  cloudSupport = false,
  description,
  compare = false,
}) {
  const [title, setTitle] = useState(requestedTitle || "Get in touch with us");

  useEffect(() => {
    setTitle(
      requestedTitle ||
        (window.location.pathname === "/deployment/dedicated"
          ? "Get Started with Dedicated Cloud"
          : "Get in touch with us"),
    );

    const script = document.createElement("script");
    script.src = "//js.hsforms.net/forms/embed/v2.js";
    script.setAttribute("data-cookieconsent", "ignore");
    document.body.appendChild(script);

    script.addEventListener("load", () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: "8738733",
          formId: "c722587c-7ef8-414b-a64e-e33a71bcf02c",
          target: "#contactHubspotForm",
          onFormReady: () => {
            setTimeout(styleHubspotIframe, 300);
          },
        });
      }
    });

    const styleHubspotIframe = () => {
      const iframe = document.querySelector("#contactHubspotForm iframe");

      if (!iframe) return;

      const iframeDoc =
        iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) return;

      const style = iframeDoc.createElement("style");

      style.innerHTML = `
    label,
    label span,
    .hs-form-field label,
    .hs-form-field label span,
    .legal-consent-container,
    .legal-consent-container p,
    .legal-consent-container span {
      color: #b9c8de !important;
      font-family: Inter, sans-serif !important;
      font-size: 14px !important;
      font-weight: 600 !important;
    }

    .hs-form-required {
      color: #ff6b6b !important;
    }

    input,
    textarea,
    select {
      background: rgba(255, 255, 255, 0.06) !important;
      color: #ddebf2 !important;
      border: 1px solid rgba(255, 255, 255, 0.12) !important;
      border-radius: 0.9rem !important;
    }

    a {
      color: #43e2c5 !important;
    }

    .hs-button {
      background: linear-gradient(90deg, #00fe6b 0%, #00b7e2 100%) !important;
      color: #111111 !important;
      border-radius: 0.9rem !important;
      font-weight: 700 !important;
    }
  `;

      if (compare) {
        style.innerHTML += `
    @font-face {
      font-family: Inter;
      src: url("/fonts/Inter-Regular.ttf");
      font-display: swap;
    }
    body, label, label span, input, textarea, select, button,
    .legal-consent-container, .legal-consent-container p, .legal-consent-container span {
      font-family: Inter, sans-serif !important;
    }
    label, label span, .hs-form-field label, .hs-form-field label span,
    .legal-consent-container, .legal-consent-container p, .legal-consent-container span {
      font-size: 14px !important;
      font-weight: 400 !important;
    }
    input[type="checkbox"] {
      appearance: auto !important;
      color-scheme: dark;
      accent-color: #43e2c5;
      width: 18px !important;
      height: 18px !important;
      min-height: 0 !important;
      padding: 0 !important;
    }
        `;
      }

      iframeDoc.head.appendChild(style);
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [requestedTitle, compare]);

  return (
    <section className={`${styles.contactBackground} ${compare ? styles.compare : ""}`} id="contact-sales">
      <div className="container">
        <div className={styles.contactSplit}>
          <div className={styles.leftContent}>
            <h2>{title}</h2>
            <p>
              {description || "Tell us a little about what you’re building and our team will help you find the right path forward."}
            </p>

            {cloudSupport ? (
              <>
                <div className={styles.supportNotice}>
                  <h3>{compare && <img className={styles.supportIcon} src="/img/site/2026/enterprise-cloud.svg" alt="" />}Weaviate Cloud Support</h3>
                  <p>
                    Need technical support, troubleshooting, or account
                    assistance? Get direct help from the Weaviate support team
                    for Cloud users and customers.
                  </p>
                  <div className={compare ? styles.supportLinks : undefined}>
                    <Link
                      className={styles.supportLink}
                      to="https://docs.weaviate.io/support"
                    >
                      Support Center{compare && " →"}
                    </Link>
                    {!compare && " · "}
                    <a
                      className={`${styles.supportLink} ${compare ? styles.supportEmail : ""}`}
                      href="mailto:support@weaviate.io"
                    >
                      support@weaviate.io
                    </a>
                  </div>
                </div>
                <div className={styles.supportNotice}>
                  <h3>{compare && <img className={styles.supportIcon} src="/img/site/2026/enterprise-support.svg" alt="" />}Developer Support</h3>
                  <p>
                    Ask technical questions, get help with your {compare ? "cluster" : "database"}, share ideas, and connect with other developers and the Weaviate team.
                  </p>
                  <div className={compare ? styles.supportLinks : undefined}>
                    <Link
                      className={styles.supportLink}
                      to="https://forum.weaviate.io/"
                    >
                      Community Forum{compare && " →"}
                    </Link>
                    {!compare && " · "}
                    <Link className={styles.supportLink} to="/learn">
                      Learning Center{compare && " →"}
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className={styles.supportNotice}>
                  <h3>Already using Weaviate?</h3>

                  <p>
                    Need technical support, troubleshooting, or account-specific
                    help?
                  </p>

                  <Link
                    className={styles.supportLink}
                    to="https://docs.weaviate.io/support"
                  >
                    Visit the Support Center →
                  </Link>
                </div>

                <Link className={styles.tryButton} to="/go/console">
                  Try Weaviate Cloud
                </Link>

                <ul className={styles.linkList}>
                  <li>
                    <Link to="/product">Explore products</Link>
                  </li>
                  <li>
                    <Link to="/pricing">View pricing</Link>
                  </li>
                  <li>
                    <Link to="/partners">Partner with us</Link>
                  </li>
                  <li>
                    <Link to="https://forum.weaviate.io/">Forum</Link>
                  </li>
                  <li>
                    <Link to="https://newsletter.weaviate.io/">Newsletter</Link>
                  </li>
                </ul>
              </>
            )}
          </div>

          <div className={styles.rightForm}>
            <div id="contactHubspotForm"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
