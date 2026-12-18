import React, { useState } from "react";
import Layout from "@theme/Layout";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Link from "@docusaurus/Link";
import { MetaSEO } from "/src/theme/MetaSEO";
import Hero from "/src/components/ProductPageTemplate/Hero";
import TrustedBy from "/src/components/Enterprise/TrustedBy";
import MigrationContactForm from "/src/components/Migrate/ContactForm";

const IMG = "/img/site/2026";
const CHROMA_IMG = "/img/site/migrate-from-chroma";

const REPO = "https://github.com/weaviate/to-weaviate";
const DOCS = `${REPO}#readme`;
const SOURCES_DOCS = `${REPO}/tree/main/docs/sources`;
const REQUEST_SOURCE = `${REPO}/issues/new`;
const WCD_CONSOLE = "https://console.weaviate.cloud/";

const installCommand = "pip install to-weaviate";

// Sources that to-weaviate 0.2.0 supports. `page` is the source's own
// migration page on this site; without one, the tile links to the guide.
const sources = [
  {
    id: "chroma",
    name: "Chroma",
    page: "/migrate-from-chroma",
    guide: `${REPO}/blob/main/docs/sources/chroma.md`,
  },
];

const sourceTileClass =
  "tw-flex tw-aspect-square tw-flex-col tw-items-center tw-justify-center tw-gap-2 tw-rounded-lg tw-border tw-border-white/10 tw-bg-[#262626] tw-p-2 tw-text-xs tw-text-[#DDEBF2] tw-no-underline hover:tw-border-[#43E2C5] hover:tw-text-[#DDEBF2] hover:tw-no-underline";

const steps = [
  {
    icon: `${IMG}/weaviate-migration-26-steps-icon-01.svg`,
    title: "Start with one collection",
    body: "Inspect it to generate a migration plan, review how its IDs, text, metadata and vectors map to Weaviate, then copy it.",
  },
  {
    icon: `${IMG}/weaviate-migration-26-steps-icon-02.svg`,
    title: "Compare search results",
    body: "Run the same filtered query in both systems, check the IDs and their order, then repeat for each collection.",
  },
  {
    icon: `${IMG}/weaviate-migration-26-steps-icon-03.svg`,
    title: "Move your traffic",
    body: "Pause source writes, sync the final changes and verify the copy, then switch your application to Weaviate.",
  },
];

const toolChecklist = [
  "Inspect your source collection and review the generated migration plan.",
  "Check the plan against Weaviate, then copy your records. Rerun copy to resume.",
  "Pause source writes, sync the final changes, and verify the copy before switching.",
];

const benefits = [
  {
    icon: `${IMG}/weaviate-migration-bottom-step-01.svg`,
    title: "Hybrid search built in",
    body: "Combine vector and keyword search in one query.",
  },
  {
    icon: `${IMG}/weaviate-migration-bottom-step-02.svg`,
    title: "Multi-tenancy from day one",
    body: "Keep each customer's data separate as you grow.",
  },
  {
    icon: `${IMG}/weaviate-migration-bottom-step-03.svg`,
    title: "Open source or fully managed",
    body: "Run it yourself under BSD-3, or let us run it on Weaviate Cloud.",
  },
  {
    icon: `${IMG}/weaviate-migration-bottom-step-04.svg`,
    title: "Ready for production",
    body: "Replication and role-based access control, with Weaviate Cloud audited for SOC 2 Type II.",
  },
  {
    icon: `${IMG}/weaviate-migration-bottom-step-05.svg`,
    title: "Ask your data questions",
    body: "The Query Agent turns plain-language questions into database operations, with 1,000 free requests a month.",
  },
  {
    icon: `${IMG}/weaviate-migration-bottom-step-06.svg`,
    title: "Free to start",
    body: "A free Weaviate Cloud database with 100,000 objects and no credit card.",
  },
];

const faqs = [
  [
    "Which databases can I migrate from?",
    "to-weaviate currently migrates from Chroma: Chroma Cloud, distributed and single-node Chroma, or a Chroma directory on disk. To ask for another source, open an issue on GitHub, or talk to our team about your migration.",
  ],
  [
    "Do I have to re-embed my data?",
    "Not if you keep the same embedding model. to-weaviate copies your existing vectors into Weaviate. If you'd rather have Weaviate vectorize your documents, you can choose that when you inspect the source.",
  ],
  [
    "Does the tool change my source database?",
    "No. to-weaviate only reads from the source. No command writes to it or deletes from it.",
  ],
  [
    "What if the copy is interrupted?",
    "Run copy again. It continues where the last run stopped, and because each object's UUID comes from its source ID, a rerun writes no duplicates.",
  ],
  [
    "Can I migrate into a free Weaviate Cloud cluster?",
    "Yes. Free (sandbox) clusters accept only the hfresh index type, so run inspect with --index hfresh. Your Weaviate server needs version 1.27.0 or later.",
  ],
  [
    "Will my existing query code work with Weaviate?",
    "No. Weaviate has its own client libraries, including Python, TypeScript, Go and Java, so your query code will change.",
  ],
  [
    "Can someone help us move?",
    "Yes. Tell us about your migration and our team will help you plan it.",
  ],
];

function Tile({ src, size = 56, className = "" }) {
  return (
    <img
      src={useBaseUrl(src)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
    />
  );
}

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="tw-mt-1 tw-shrink-0"
    >
      <path
        d="M3 8.5l3 3 7-7"
        fill="none"
        stroke="#43E2C5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <p className="tw-m-0 tw-mb-4 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-uppercase tw-tracking-[0.12em] tw-text-[#43E2C5]">
      {children}
    </p>
  );
}

function MigrationDiagram() {
  return (
    <figure className="tw-m-0">
      <img
        src={useBaseUrl(`${IMG}/weaviate-migration-diagram.svg`)}
        width="560"
        height="430"
        className="tw-h-auto tw-w-full"
        alt="A source collection's ID, document text, topic and embedding mapped to Weaviate as a UUID plus sourceId, a body property, a topic property and the object vector. The same filtered search runs against both."
      />
    </figure>
  );
}

function SourceGrid() {
  return (
    <ul className="tw-m-0 tw-grid tw-list-none tw-grid-cols-3 tw-gap-3 tw-p-0 sm:tw-grid-cols-5">
      {sources.map(({ id, name, page, guide }) => (
        <li key={id}>
          {page ? (
            <Link to={page} className={sourceTileClass}>
              {name}
            </Link>
          ) : (
            <a href={guide} className={sourceTileClass}>
              {name}
            </a>
          )}
        </li>
      ))}
      <li>
        <a
          href={REQUEST_SOURCE}
          className="tw-flex tw-aspect-square tw-flex-col tw-items-center tw-justify-center tw-gap-2 tw-rounded-lg tw-border tw-border-dashed tw-border-white/20 tw-p-2 tw-text-center tw-text-xs tw-text-[#B9C8DE] tw-no-underline hover:tw-border-[#43E2C5] hover:tw-text-[#DDEBF2] hover:tw-no-underline"
        >
          <span
            className="tw-text-2xl tw-leading-none tw-text-[#43E2C5]"
            aria-hidden="true"
          >
            +
          </span>
          Request a source
        </a>
      </li>
    </ul>
  );
}

export default function MigratePage() {
  const [status, setStatus] = useState("");
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setStatus("Copied");
    } catch {
      setStatus("Select the install command and copy it manually.");
    }
  }

  return (
    <Layout
      title="Weaviate Migration Service"
      description="Move your vector data to Weaviate. Map your schema, copy your embeddings, verify the results, and switch your application with minimal downtime."
    >
      <main>
        <MetaSEO img="og/website/migrate.png" />
        <Hero
          title="Weaviate"
          subtitle="Migration Service"
          description="Move your vector data to Weaviate with confidence. Our Migration Service handles schema mapping, data transfer and validation, with minimal downtime."
          primaryCta={{ label: "Get started", to: "#get-started" }}
          secondaryCta={{ label: "Documentation", to: DOCS }}
          media={<MigrationDiagram />}
        />

        <TrustedBy />

        <section
          className="tw-bg-[#111111] tw-py-16 tw-text-white"
          aria-labelledby="migration-process"
        >
          <div className="container">
            <Eyebrow>Migration process</Eyebrow>
            <h2 id="migration-process" className="!tw-mb-4 tw-text-[#DDEBF2]">
              Migrate your data to Weaviate in 3 steps
            </h2>
            <p className="tw-mb-10 tw-max-w-2xl tw-font-['Inter'] tw-leading-relaxed tw-text-[#B9C8DE]">
              Switch vector databases without putting your AI apps at risk. We
              handle schema mapping, embedding transfer and validation, so you
              can check every collection before you switch.
            </p>
            <div className="tw-grid tw-items-stretch tw-gap-6 lg:tw-grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <ol className="tw-m-0 tw-grid tw-list-none tw-gap-4 tw-p-0">
                {steps.map(({ icon, title, body }, index) => (
                  <li
                    key={icon}
                    className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6"
                  >
                    <div className="tw-mb-4 tw-flex tw-items-center tw-gap-4">
                      <Tile src={icon} size={48} className="tw-shrink-0" />
                      <div>
                        <p className="tw-m-0 tw-text-xs tw-font-semibold tw-uppercase tw-tracking-[0.12em] tw-text-[#43E2C5]">
                          Step {index + 1}
                        </p>
                        <h3 className="!tw-m-0 tw-text-[#DDEBF2]">{title}</h3>
                      </div>
                    </div>
                    <p className="tw-m-0 tw-font-['Inter'] tw-leading-relaxed tw-text-[#B9C8DE]">
                      {body}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="tw-flex tw-items-center tw-justify-center tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6">
                <img
                  src={useBaseUrl(`${IMG}/weaviate-migration-diagram.svg`)}
                  className="tw-h-auto tw-w-full"
                  alt="A source collection's ID, document text, topic and embedding mapped to Weaviate as a UUID plus sourceId, a body property, a topic property and the object vector. The same filtered search runs against both."
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="get-started"
          className="tw-bg-[#111111] tw-py-16"
          aria-labelledby="get-started-heading"
        >
          <div className="container">
            <Eyebrow>Get started</Eyebrow>
            <h2
              id="get-started-heading"
              className="!tw-mb-10 tw-max-w-3xl tw-text-[#DDEBF2]"
            >
              Move to Weaviate without risking your AI applications or losing
              data
            </h2>
            <div className="tw-grid tw-items-start tw-gap-6 lg:tw-grid-cols-2">
              <div className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6 md:tw-p-8">
                <div className="tw-mb-5 tw-flex tw-items-center tw-gap-4">
                  <Tile
                    src={`${CHROMA_IMG}/step-switch.svg`}
                    size={48}
                    className="tw-shrink-0"
                  />
                  <h3 className="!tw-m-0 tw-text-[#DDEBF2]">
                    Migrate with to-weaviate
                  </h3>
                </div>
                <p className="tw-border-b tw-border-white/10 tw-pb-6 tw-font-['Inter'] tw-leading-relaxed tw-text-[#B9C8DE]">
                  Use the open-source migration tool maintained by the Weaviate
                  team to move your collections, including vectors, text, and
                  metadata. It only reads from your source, and its verify step
                  compares counts, IDs and a sample of records before you
                  switch.
                </p>
                <ul className="tw-m-0 tw-mb-8 tw-grid tw-list-none tw-gap-3 tw-p-0">
                  {toolChecklist.map((item) => (
                    <li
                      key={item}
                      className="tw-flex tw-gap-3 tw-font-['Inter'] tw-text-[#B9C8DE]"
                    >
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-6">
                  <a
                    href={WCD_CONSOLE}
                    className="tw-inline-flex tw-min-h-[44px] tw-items-center tw-rounded-md tw-px-5 tw-font-semibold tw-text-white tw-no-underline hover:tw-bg-white/10 hover:tw-text-white hover:tw-no-underline"
                    style={{ border: "0.5px solid #43E2C5" }}
                  >
                    Open in Weaviate Cloud
                  </a>
                  <a
                    href={DOCS}
                    className="tw-font-semibold tw-text-[#43E2C5] tw-underline-offset-4 hover:tw-underline"
                  >
                    Read the docs →
                  </a>
                </div>
              </div>

              <div className="tw-min-w-0 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6 md:tw-p-8">
                <h3 className="!tw-mb-4 tw-text-[#DDEBF2]">
                  Install the migration tool
                </h3>
                <pre
                  className="!tw-m-0 tw-overflow-x-auto !tw-rounded-lg !tw-border-0 !tw-bg-[#262626] tw-p-4"
                  style={{
                    "--ifm-pre-background": "#262626",
                    "--ifm-pre-color": "#DDEBF2",
                  }}
                >
                  <code className="!tw-border-0 !tw-bg-transparent !tw-p-0 tw-font-mono tw-text-[#DDEBF2]">
                    {installCommand}
                  </code>
                </pre>
                <button
                  type="button"
                  onClick={copyInstallCommand}
                  className="tw-mt-4 tw-inline-flex tw-min-h-[48px] tw-cursor-pointer tw-items-center tw-justify-center tw-rounded-md tw-bg-transparent tw-px-6 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-white hover:tw-bg-white/10"
                  style={{ border: "0.5px solid #ECF4F8" }}
                  aria-live="polite"
                >
                  {status === "Copied" ? "Copied" : "Copy install command"}
                </button>
                {status && status !== "Copied" && (
                  <span
                    className="tw-mt-2 tw-block tw-text-[#B9C8DE]"
                    role="alert"
                  >
                    {status}
                  </span>
                )}
                <p className="tw-mb-0 tw-mt-3 tw-text-sm tw-text-[#B9C8DE]">
                  Requires Python 3.10 or newer and Weaviate 1.27.0 or later.
                </p>

                <h4 className="!tw-mb-4 tw-mt-8 tw-text-[#43E2C5]">
                  Migrate from:
                </h4>
                <SourceGrid />
                <p className="tw-mb-0 tw-mt-4 tw-text-sm tw-text-[#B9C8DE]">
                  <a
                    href={SOURCES_DOCS}
                    className="tw-text-[#43E2C5] tw-underline tw-underline-offset-4"
                  >
                    See the source guides
                  </a>{" "}
                  for settings, data mapping and limits.
                </p>
                <p className="tw-mb-0 tw-mt-2 tw-text-sm tw-text-[#B9C8DE]">
                  Moving off Chroma Cloud?{" "}
                  <Link
                    to="/migrate-from-chroma"
                    className="tw-text-[#43E2C5] tw-underline tw-underline-offset-4"
                  >
                    See the Chroma Cloud migration page
                  </Link>{" "}
                  for the wind-down dates and steps.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="tw-bg-[#111111] tw-py-16 tw-text-white">
          <div className="container">
            <h2 className="!tw-mb-10 tw-text-[#DDEBF2]">
              Why teams move to Weaviate
            </h2>
            <div className="tw-grid tw-gap-4 md:tw-grid-cols-2 lg:tw-grid-cols-3">
              {benefits.map(({ icon, title, body }) => (
                <article
                  key={title}
                  className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6"
                >
                  <div className="tw-mb-4 tw-flex tw-items-center tw-gap-3 tw-border-b tw-border-white/10 tw-pb-4">
                    <Tile src={icon} size={28} className="tw-shrink-0" />
                    <h3 className="!tw-m-0 tw-text-[#DDEBF2]">{title}</h3>
                  </div>
                  <p className="tw-m-0 tw-font-['Inter'] tw-leading-relaxed tw-text-[#B9C8DE]">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="tw-bg-[#111111] tw-py-16"
          aria-labelledby="migration-faq"
        >
          <div className="container">
            <h2
              id="migration-faq"
              className="!tw-mb-8 tw-text-center tw-text-[#DDEBF2]"
            >
              Migration FAQ
            </h2>
            <div className="tw-mx-auto tw-grid tw-max-w-[860px] tw-gap-3">
              {faqs.map(([question, answer], index) => {
                const isOpen = expandedQuestion === index;
                return (
                  <div
                    key={question}
                    className="tw-overflow-hidden tw-rounded-[14px] tw-border tw-border-white/10 tw-bg-[#1a1a1a]"
                  >
                    <button
                      type="button"
                      className="tw-flex tw-min-h-[64px] tw-w-full tw-cursor-pointer tw-items-center tw-justify-between tw-gap-5 tw-border-0 tw-bg-transparent tw-px-6 tw-py-4 tw-text-left tw-font-['Plus_Jakarta_Sans'] tw-text-base tw-font-semibold tw-text-[#DDEBF2]"
                      aria-expanded={isOpen}
                      aria-controls={`migration-faq-answer-${index}`}
                      onClick={() => setExpandedQuestion(isOpen ? null : index)}
                    >
                      <span>{question}</span>
                      <span
                        className="tw-text-2xl tw-leading-none tw-text-[#43E2C5]"
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div id={`migration-faq-answer-${index}`} hidden={!isOpen}>
                      <p className="tw-m-0 tw-px-6 tw-pb-6 tw-font-['Inter'] tw-leading-relaxed tw-text-[#B9C8DE]">
                        {answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact-team">
          <MigrationContactForm />
        </section>
      </main>
    </Layout>
  );
}
