import React, { useEffect, useState } from "react";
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
    <div
      className={`tw-grid tw-grid-cols-1 tw-gap-4 ${hero ? "md:tw-grid-cols-2 lg:tw-grid-cols-3" : "md:tw-grid-cols-2 lg:tw-grid-cols-4"}`}
    >
      {stats.map((stat) => (
        <StatCard key={stat.value + stat.label} stat={stat} icon={icons} />
      ))}
    </div>
  );
}

function Chart({ chart, competitor }) {
  if (chart.type === "bar")
    return <BarChart chart={chart} competitor={competitor} />;
  if (chart.type === "hbar")
    return <HBarChart chart={chart} competitor={competitor} />;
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
          {block.charts.map((chart) => (
            <Chart
              key={chart.title}
              chart={chart}
              competitor={data.competitor}
            />
          ))}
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

function BenchmarkSection({ section, data, active }) {
  return (
    <section
      id={section.id}
      role="tabpanel"
      aria-labelledby={`${section.id}-tab`}
      tabIndex={0}
      hidden={!active}
      className={`tw-bg-[#111111] tw-pb-16 tw-pt-12 tw-text-white md:tw-pb-20 md:tw-pt-14 ${anchorClass}`}
    >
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
            <BenchmarkBlock
              key={`${section.id}-${block.type}-${index}`}
              block={block}
              data={data}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Methodology({ methodology }) {
  return (
    <section
      id="how-we-tested"
      className={`tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20 ${anchorClass}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow={methodology.eyebrow}
          title={methodology.title}
        />
        {/* Figma: no cards, just a green rule over each column and plain lines of text. */}
        <div className="tw-mt-4 tw-grid tw-gap-8 md:tw-grid-cols-3 md:tw-gap-6">
          {methodology.columns.map((column) => (
            <article
              key={column.title}
              className="tw-pt-6"
              style={{ borderTop: `2px solid ${WEAVIATE}` }}
            >
              <h3
                className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold md:tw-text-xl"
                style={{ color: HEADING }}
              >
                {column.title}
              </h3>
              <ul className="!tw-mb-0 !tw-mt-3 tw-list-none !tw-p-0">
                {column.points.map((point) => (
                  <li
                    key={point}
                    className="!tw-m-0 tw-font-['Inter'] tw-text-base tw-leading-[1.7]"
                    style={{ color: BODY }}
                  >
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
  const [activeSectionId, setActiveSectionId] = useState(
    data.sections[0]?.id ?? "",
  );
  const firstLineEnd = data.hero.title.indexOf(" vs ");

  useEffect(() => {
    function syncTabFromHash() {
      const id = window.location.hash.slice(1);
      if (data.sections.some((section) => section.id === id)) {
        setActiveSectionId(id);
      }
    }

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    window.addEventListener("popstate", syncTabFromHash);
    return () => {
      window.removeEventListener("hashchange", syncTabFromHash);
      window.removeEventListener("popstate", syncTabFromHash);
    };
  }, [data.sections]);

  function selectSection(id) {
    if (!data.sections.some((section) => section.id === id)) return;
    setActiveSectionId(id);
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
  }

  return (
    <Layout title={data.seo.title} description={data.seo.description}>
      <main className="tw-bg-[#111111] tw-text-white">
        <MetaSEO img={data.seo.ogImage} />
        <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
          <div className="container">
            <header className="tw-mb-10 tw-max-w-4xl">
              <p
                className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-uppercase tw-tracking-[0.12em]"
                style={{ color: WEAVIATE }}
              >
                {data.hero.eyebrow}
              </p>
              <h1 className="!tw-mb-0 !tw-mt-4 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold !tw-leading-tight md:tw-text-6xl">
                {firstLineEnd > -1 ? (
                  <>
                    <span style={{ color: WEAVIATE }}>
                      {data.hero.title.slice(0, firstLineEnd)}
                    </span>
                    <span style={{ color: HEADING }}>
                      {data.hero.title.slice(firstLineEnd)}
                    </span>
                  </>
                ) : (
                  data.hero.title
                )}
              </h1>
              <p
                className="!tw-mb-0 !tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-base tw-leading-relaxed md:tw-text-lg"
                style={{ color: BODY }}
              >
                {data.hero.intro}
              </p>
            </header>
            <StatGrid stats={data.hero.stats} icons hero />
            <Footnote>{data.hero.footnote}</Footnote>
          </div>
        </section>

        <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
          <div className="container">
            <SectionHeader
              title={data.results.title}
              intro={data.results.intro}
            />
            <ComparisonTable
              rows={data.results.rows}
              competitor={data.competitor}
            />
            <WorkloadMatrix
              workloads={data.results.workloads}
              competitor={data.competitor}
            />
            <Footnote>{data.results.footnote}</Footnote>
          </div>
        </section>

        <div className="tw-relative">
          <SectionNav
            items={data.sections}
            activeId={activeSectionId}
            onSelect={selectSection}
          />
          {data.sections.map((section) => (
            <BenchmarkSection
              key={section.id}
              section={section}
              data={data}
              active={section.id === activeSectionId}
            />
          ))}
        </div>

        <Methodology methodology={data.methodology} />
        <CtaCard cta={data.cta} />
      </main>
    </Layout>
  );
}
