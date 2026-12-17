import React from "react";
import Layout from "@theme/Layout";
import { MetaSEO } from "/src/theme/MetaSEO";
import CtaCard from "/src/components/Benchmarks/CtaCard";
import SectionHeader from "/src/components/Benchmarks/SectionHeader";
import { overview, overviewCta } from "/src/components/Benchmarks/data";
import { BODY, HEADING, WEAVIATE } from "/src/components/Benchmarks/tokens";

function ComparisonCardBody({ card }) {
  return (
    <div className="tw-p-6 md:tw-p-8">
      <div className="tw-mb-5 tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
        <h2 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-2xl tw-font-semibold" style={{ color: HEADING }}>
          Weaviate vs {card.competitor.name}
        </h2>
        {card.status ? (
          <span className="tw-rounded-full tw-border tw-border-white/20 tw-px-3 tw-py-1 tw-font-mono tw-text-xs tw-text-[#DDEBF2]">
            {card.status}
          </span>
        ) : null}
      </div>
      {card.headline ? (
        <>
          <p className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-2xl tw-font-semibold" style={{ color: WEAVIATE }}>{card.headline}</p>
          <div className="tw-mt-6 tw-grid tw-gap-4 sm:tw-grid-cols-3">
            {card.stats.map((stat) => (
              <div key={stat.label} className="tw-border-t tw-border-white/10 tw-pt-4">
                <p className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-semibold tw-tabular-nums" style={{ color: HEADING }}>{stat.value}</p>
                <p className="!tw-mb-0 !tw-mt-1 tw-font-['Inter'] tw-text-sm" style={{ color: BODY }}>{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="!tw-mb-0 !tw-mt-5 tw-font-mono tw-text-xs tw-text-[#A5AFBF]">{card.date}</p>
          <span className="tw-mt-5 tw-inline-flex tw-font-['Inter'] tw-font-semibold tw-text-[#5DE897]">
            {card.linkLabel}
          </span>
        </>
      ) : (
        <>
          <p
            className="!tw-m-0 tw-font-['Inter'] tw-leading-relaxed"
            style={{ color: BODY }}
            data-copy-status={card.copyIsPlaceholder ? "placeholder" : undefined}
          >
            {card.copy}
          </p>
          {card.expected ? (
            <p className="!tw-mb-0 !tw-mt-4 tw-font-mono tw-text-xs tw-text-[#A5AFBF]">{card.expected}</p>
          ) : null}
        </>
      )}
    </div>
  );
}

function ComparisonCard({ card }) {
  if (!card.href) {
    return (
      <article className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a]">
        <ComparisonCardBody card={card} />
      </article>
    );
  }
  return (
    <a
      href={card.href}
      aria-label={`Weaviate vs ${card.competitor.name}: ${card.linkLabel}`}
      className="tw-group tw-relative tw-block tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-text-inherit tw-no-underline tw-transition-colors hover:tw-border-white/20 hover:tw-text-inherit focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4 focus-visible:tw-outline-[#5DE897] after:tw-absolute after:tw-inset-0 after:tw-content-['']"
    >
      <ComparisonCardBody card={card} />
    </a>
  );
}

export default function BenchmarksOverviewPage() {
  return (
    <Layout
      title="Vector database benchmarks"
      description="Head-to-head benchmarks of Weaviate against other vector databases on real production workloads."
    >
      <main className="tw-bg-[#111111] tw-text-white">
        <MetaSEO img="og/website/benchmarks.png" />
        <section className="tw-bg-[#111111] tw-pt-24 tw-pb-12 tw-text-white">
          <div className="container">
            <header className="tw-max-w-4xl">
              <p className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-uppercase tw-tracking-[0.12em]" style={{ color: WEAVIATE }}>
                {overview.hero.eyebrow}
              </p>
              <h1 className="!tw-mb-0 !tw-mt-4 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold !tw-leading-tight md:tw-text-6xl" style={{ color: HEADING }}>
                {overview.hero.title}
              </h1>
              <p
                className="!tw-mb-0 !tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-base tw-leading-relaxed md:tw-text-lg"
                style={{ color: BODY }}
                data-copy-status={overview.hero.introIsPlaceholder ? "placeholder" : undefined}
              >
                {overview.hero.intro}
              </p>
            </header>
          </div>
        </section>
        <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
          <div className="container">
            <div className="tw-grid tw-items-start tw-gap-5 md:tw-grid-cols-2">
              {overview.cards.map((card) => <ComparisonCard key={card.competitor.name} card={card} />)}
            </div>
            <div className="tw-mt-8">
              <SectionHeader title="How we benchmark" />
              <div className="tw-grid tw-gap-5 md:tw-grid-cols-3">
                {overview.principles.map((principle) => (
                  <article key={principle.title} className="tw-border-t-2 tw-border-[#5DE897] tw-bg-[#1a1a1a] tw-p-6">
                    <h3 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-semibold" style={{ color: HEADING }}>{principle.title}</h3>
                    <p
                      className="!tw-mb-0 !tw-mt-3 tw-font-['Inter'] tw-leading-relaxed"
                      style={{ color: BODY }}
                      data-copy-status={principle.copyIsPlaceholder ? "placeholder" : undefined}
                    >
                      {principle.body}
                    </p>
                  </article>
                ))}
              </div>
              <a
                href="/benchmarks/opensearch#how-we-tested"
                className="tw-mt-6 tw-inline-flex tw-font-['Inter'] tw-font-semibold tw-text-[#5DE897] tw-underline-offset-4 hover:tw-text-[#76f0a7] focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4"
              >
                See the full method →
              </a>
            </div>
            <div className="tw-mt-8">
              <CtaCard cta={overviewCta} embedded />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
