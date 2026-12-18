import React from "react";
import Layout from "@theme/Layout";
import { MetaSEO } from "/src/theme/MetaSEO";
import CtaCard from "/src/components/Benchmarks/CtaCard";
import SectionHeader from "/src/components/Benchmarks/SectionHeader";
import { overview, overviewCta } from "/src/components/Benchmarks/data";
import {
  BODY,
  HEADING,
  MUTED,
  WEAVIATE,
} from "/src/components/Benchmarks/tokens";

// A card counts as published once it has a headline in data.js. Until then it shows as "Next up".
const isPublished = (card) => Boolean(card.headline);

const CARD = "tw-rounded-2xl tw-bg-[#1a1a1a]";
const STATUS_PILL =
  "tw-rounded-full tw-px-3 tw-py-1 tw-font-mono tw-text-xs tw-leading-none";

function Stats({ stats }) {
  return (
    <dl className="!tw-m-0 tw-grid tw-gap-4 sm:tw-grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="tw-flex tw-flex-col tw-gap-1 tw-border-t tw-border-white/10 tw-pt-4"
        >
          <dt
            className="tw-order-2 tw-font-['Inter'] tw-text-sm"
            style={{ color: BODY }}
          >
            {stat.label}
          </dt>
          <dd
            className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-2xl tw-font-semibold tw-tabular-nums"
            style={{ color: HEADING }}
          >
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A finished benchmark. `wide` lays it out across the full row when it's the only one. */
function ResultCard({ card, wide }) {
  // Without a link yet, render the same card as a plain article.
  const Tag = card.href ? "a" : "article";
  const linkProps = card.href
    ? {
        href: card.href,
        "aria-label": `Weaviate vs ${card.competitor.name}: ${card.linkLabel}`,
      }
    : {};
  return (
    <Tag
      {...linkProps}
      className={`${CARD} tw-group tw-block tw-p-6 tw-text-inherit !tw-no-underline tw-transition-colors hover:tw-bg-[#1f1f1f] hover:tw-text-inherit focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4 focus-visible:tw-outline-[#5DE897] md:tw-p-8`}
    >
      <div
        className={
          wide
            ? "tw-grid tw-gap-8 lg:tw-grid-cols-[1fr_1.1fr] lg:tw-items-end"
            : "tw-grid tw-gap-6"
        }
      >
        <div>
          <h2
            className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-semibold"
            style={{ color: HEADING }}
          >
            Weaviate vs {card.competitor.name}
          </h2>
          <p
            className={`!tw-mb-0 !tw-mt-3 tw-font-['Plus_Jakarta_Sans'] tw-font-semibold !tw-leading-tight ${wide ? "tw-text-3xl md:tw-text-4xl" : "tw-text-2xl"}`}
            style={{ color: WEAVIATE }}
          >
            {card.headline}
          </p>
          <p
            className="!tw-mb-0 !tw-mt-4 tw-font-mono tw-text-xs"
            style={{ color: MUTED }}
          >
            {card.date}
          </p>
          {card.href ? (
            <span
              className="tw-mt-6 tw-inline-flex tw-font-['Inter'] tw-font-semibold group-hover:tw-underline tw-underline-offset-4"
              style={{ color: WEAVIATE }}
            >
              {card.linkLabel}
            </span>
          ) : null}
        </div>
        <Stats stats={card.stats} />
      </div>
    </Tag>
  );
}

/** A benchmark still running: a slim dashed row, so it doesn't look like a missing result. */
function UpcomingRow({ card }) {
  return (
    <article
      className="tw-flex tw-flex-col tw-gap-3 tw-rounded-2xl tw-border tw-border-dashed tw-border-white/15 tw-px-6 tw-py-5 md:tw-flex-row md:tw-items-center md:tw-gap-6 md:tw-px-8"
      data-copy-status={card.copyIsPlaceholder ? "placeholder" : undefined}
    >
      <div className="tw-flex tw-shrink-0 tw-items-center tw-gap-3">
        <span
          className="tw-font-mono tw-text-xs tw-uppercase tw-tracking-wide"
          style={{ color: MUTED }}
        >
          Next up
        </span>
        <h2
          className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold"
          style={{ color: HEADING }}
        >
          Weaviate vs {card.competitor.name}
        </h2>
        {card.status ? (
          <span
            className={STATUS_PILL}
            style={{ color: BODY, border: "1px solid rgba(255,255,255,0.2)" }}
          >
            {card.status}
          </span>
        ) : null}
      </div>
      <p
        className="!tw-m-0 tw-flex-1 tw-font-['Inter'] tw-text-sm tw-leading-relaxed"
        style={{ color: BODY }}
      >
        {card.copy}
        {card.expected ? (
          <span
            className="tw-ml-2 tw-font-mono tw-text-xs"
            style={{ color: MUTED }}
          >
            {card.expected}
          </span>
        ) : null}
      </p>
    </article>
  );
}

function Principles({ principles }) {
  return (
    <div className="tw-mt-4 tw-grid tw-gap-8 md:tw-grid-cols-3 md:tw-gap-6">
      {principles.map((principle) => (
        <article
          key={principle.title}
          className="tw-pt-6"
          style={{ borderTop: `2px solid ${WEAVIATE}` }}
        >
          <h3
            className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold md:tw-text-xl"
            style={{ color: HEADING }}
          >
            {principle.title}
          </h3>
          <p
            className="!tw-mb-0 !tw-mt-3 tw-font-['Inter'] tw-text-base tw-leading-relaxed"
            style={{ color: BODY }}
            data-copy-status={
              principle.copyIsPlaceholder ? "placeholder" : undefined
            }
          >
            {principle.body}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function BenchmarksOverviewPage() {
  const published = overview.cards.filter(isPublished);
  const upcoming = overview.cards.filter((card) => !isPublished(card));
  const single = published.length === 1;

  return (
    <Layout
      title="Vector database benchmarks"
      description="Head-to-head benchmarks of Weaviate against other vector databases on real production workloads."
    >
      <main className="tw-bg-[#111111] tw-text-white">
        <MetaSEO img="og/website/benchmarks.png" />

        <section className="tw-bg-[#111111] tw-pb-12 tw-pt-24 tw-text-white">
          <div className="container">
            <header className="tw-max-w-4xl">
              <p
                className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-[15px] tw-font-normal tw-uppercase"
                style={{ color: WEAVIATE }}
              >
                {overview.hero.eyebrow}
              </p>
              <h1
                className="!tw-mb-0 !tw-mt-4 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold !tw-leading-tight md:tw-text-6xl"
                style={{ color: HEADING }}
              >
                {overview.hero.title}
              </h1>
              <p
                className="!tw-mb-0 !tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-base tw-leading-relaxed md:tw-text-lg"
                style={{ color: BODY }}
                data-copy-status={
                  overview.hero.introIsPlaceholder ? "placeholder" : undefined
                }
              >
                {overview.hero.intro}
              </p>
            </header>
          </div>
        </section>

        <section className="tw-bg-[#111111] tw-pb-16 tw-text-white md:tw-pb-20">
          <div className="container">
            <div
              className={`tw-grid tw-gap-5 ${single ? "" : "md:tw-grid-cols-2"}`}
            >
              {published.map((card) => (
                <ResultCard
                  key={card.competitor.name}
                  card={card}
                  wide={single}
                />
              ))}
            </div>
            {upcoming.length ? (
              <div className="tw-mt-5 tw-grid tw-gap-3">
                {upcoming.map((card) => (
                  <UpcomingRow key={card.competitor.name} card={card} />
                ))}
              </div>
            ) : null}

            <div className="tw-mt-20">
              <SectionHeader title="How we benchmark" />
              <Principles principles={overview.principles} />
              <a
                href="/benchmarks/opensearch#how-we-tested"
                className="tw-mt-8 tw-inline-flex tw-font-['Inter'] tw-font-semibold !tw-no-underline hover:tw-underline tw-underline-offset-4 focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4"
                style={{ color: WEAVIATE }}
              >
                See the full method →
              </a>
            </div>

            <div className="tw-mt-16">
              <CtaCard cta={overviewCta} embedded />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
