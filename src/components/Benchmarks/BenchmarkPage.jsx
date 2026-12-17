import React from "react";
import Layout from "@theme/Layout";
import { MetaSEO } from "/src/theme/MetaSEO";
import BarChart from "./BarChart";
import Callout from "./Callout";
import ComparisonTable from "./ComparisonTable";
import CtaCard from "./CtaCard";
import Footnote from "./Footnote";
import HBarChart from "./HBarChart";
import LineChart from "./LineChart";
import SectionHeader from "./SectionHeader";
import SectionNav from "./SectionNav";
import SpecStrip from "./SpecStrip";
import StatCard from "./StatCard";
import Testimonial from "./Testimonial";
import WorkloadMatrix from "./WorkloadMatrix";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const anchorClass = "tw-scroll-mt-[calc(var(--ifm-navbar-height)+64px)]";

function StatGrid({ stats, icons = false, hero = false }) {
  return (
    <div className={`tw-grid tw-grid-cols-1 tw-gap-4 ${hero ? "md:tw-grid-cols-2 lg:tw-grid-cols-3" : "md:tw-grid-cols-2 lg:tw-grid-cols-4"}`}>
      {stats.map((stat) => <StatCard key={stat.value + stat.label} stat={stat} icon={icons} />)}
    </div>
  );
}

function Chart({ chart, competitor }) {
  if (chart.type === "bar") return <BarChart chart={chart} competitor={competitor} />;
  if (chart.type === "hbar") return <HBarChart chart={chart} competitor={competitor} />;
  return null;
}

function BenchmarkBlock({ block, data }) {
  switch (block.type) {
    case "stats":
      return <StatGrid stats={block.items} />;
    case "testimonial":
      return <Testimonial testimonial={block} blogUrl={block.href} />;
    case "chartPair":
      return (
        <div className="tw-grid tw-gap-5 lg:tw-grid-cols-2">
          {block.charts.map((chart) => <Chart key={chart.title} chart={chart} competitor={data.competitor} />)}
        </div>
      );
    case "lineChart":
      return <LineChart chart={{ ...block, competitor: data.competitor }} />;
    case "hbarChart":
      return <HBarChart chart={block} competitor={data.competitor} />;
    case "callout":
      return <Callout {...block} competitor={data.competitor} />;
    case "specStrip":
      return (
        <div>
          <SpecStrip items={block.items} />
          {block.footnote ? <Footnote>{block.footnote}</Footnote> : null}
        </div>
      );
    case "footnote":
      return <Footnote>{block.text}</Footnote>;
    default:
      return null;
  }
}

function BenchmarkSection({ section, data }) {
  return (
    <section id={section.id} className={`tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20 ${anchorClass}`}>
      <div className="container">
        <SectionHeader
          id={`${section.id}-heading`}
          eyebrow={section.eyebrow}
          badge={section.badge}
          title={section.title}
          highlight={section.highlight}
          intro={section.intro}
        />
        <div className="tw-grid tw-gap-5">
          {section.blocks.map((block, index) => (
            <BenchmarkBlock key={`${section.id}-${block.type}-${index}`} block={block} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Methodology({ methodology }) {
  return (
    <section id="how-we-tested" className={`tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20 ${anchorClass}`}>
      <div className="container">
        <SectionHeader eyebrow={methodology.eyebrow} title={methodology.title} />
        <div className="tw-grid tw-gap-5 md:tw-grid-cols-3">
          {methodology.columns.map((column) => (
            <article key={column.title} className="tw-border-t-2 tw-border-[#5DE897] tw-bg-[#1a1a1a] tw-p-6">
              <h3 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-semibold" style={{ color: HEADING }}>{column.title}</h3>
              <ul className="!tw-mb-0 !tw-mt-4 tw-list-none !tw-p-0">
                {column.points.map((point) => (
                  <li key={point} className="!tw-m-0 tw-border-t tw-border-white/10 tw-py-3 tw-font-['Inter'] tw-text-sm tw-leading-relaxed" style={{ color: BODY }}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Footnote>{methodology.footnote}</Footnote>
      </div>
    </section>
  );
}

export default function BenchmarkPage({ data }) {
  const firstLineEnd = data.hero.title.indexOf(" vs ");
  return (
    <Layout title={data.seo.title} description={data.seo.description}>
      <main className="tw-bg-[#111111] tw-text-white">
        <MetaSEO img={data.seo.ogImage} />
        <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
          <div className="container">
            <header className="tw-mb-10 tw-max-w-4xl">
              <a
                href="/benchmarks"
                className="tw-mb-6 tw-inline-flex tw-font-['Inter'] tw-text-sm tw-font-semibold tw-text-[#B9C8DE] tw-underline-offset-4 hover:tw-text-white focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4"
              >
                ← All benchmarks
              </a>
              <p className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-uppercase tw-tracking-[0.12em]" style={{ color: WEAVIATE }}>
                {data.hero.eyebrow}
              </p>
              <h1 className="!tw-mb-0 !tw-mt-4 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold !tw-leading-tight md:tw-text-6xl">
                {firstLineEnd > -1 ? (
                  <>
                    <span style={{ color: WEAVIATE }}>{data.hero.title.slice(0, firstLineEnd)}</span>
                    <span style={{ color: HEADING }}>{data.hero.title.slice(firstLineEnd)}</span>
                  </>
                ) : data.hero.title}
              </h1>
              <p className="!tw-mb-0 !tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-base tw-leading-relaxed md:tw-text-lg" style={{ color: BODY }}>
                {data.hero.intro}
              </p>
            </header>
            <StatGrid stats={data.hero.stats} icons hero />
            <Footnote>{data.hero.footnote}</Footnote>
          </div>
        </section>

        <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
          <div className="container">
            <SectionHeader title={data.results.title} intro={data.results.intro} />
            <ComparisonTable rows={data.results.rows} competitor={data.competitor} />
            <WorkloadMatrix workloads={data.results.workloads} competitor={data.competitor} />
            <Footnote>{data.results.footnote}</Footnote>
          </div>
        </section>

        <div className="tw-relative">
          <SectionNav items={data.sections} />
          {data.sections.map((section) => <BenchmarkSection key={section.id} section={section} data={data} />)}
        </div>

        <Methodology methodology={data.methodology} />
        <CtaCard cta={data.cta} />
      </main>
    </Layout>
  );
}
