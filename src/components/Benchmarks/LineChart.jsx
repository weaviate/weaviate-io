import React from "react";
import { BODY, GRID, HEADING, MUTED, WEAVIATE } from "./tokens";
import { linearScale, useChartWidth } from "./chartUtils";

const HEIGHT = 300;
const LEFT = 58;
const TOP = 38;
const BOTTOM = 52;

export default function LineChart({ chart }) {
  const [chartRef, width] = useChartWidth();
  const right = width < 440 ? 118 : 158;
  const plotWidth = width - LEFT - right;
  const plotHeight = HEIGHT - TOP - BOTTOM;
  const maxValue = Math.ceil(Math.max(...chart.points.flatMap((point) => [point.weaviate, point.competitor])) / 500) * 500;
  const tickStep = Math.ceil(maxValue / 4 / 500) * 500;
  const ticks = Array.from({ length: Math.floor(maxValue / tickStep) + 1 }, (_, index) => index * tickStep);
  const xs = chart.points.map((_, index) => LEFT + (plotWidth * index) / (chart.points.length - 1));
  const y = (value) => TOP + plotHeight - linearScale(value, 0, maxValue, plotHeight);
  const weaviatePath = chart.points.map((point, index) => `${index ? "L" : "M"} ${xs[index]} ${y(point.weaviate)}`).join(" ");
  const competitorPath = chart.points.map((point, index) => `${index ? "L" : "M"} ${xs[index]} ${y(point.competitor)}`).join(" ");
  const description = chart.points.map((point) => `${point.label} threads: Weaviate ${point.weaviate}, ${chart.competitor.name} ${point.competitor} reads per second`).join("; ");
  const lastPoint = chart.points[chart.points.length - 1];

  return (
    <figure className="tw-m-0 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5 md:tw-p-6" role="img" aria-label={`${chart.title}. ${chart.better}. ${description}.`}>
      <figcaption className="tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold" style={{ color: HEADING }}>
        {chart.title} <span className="tw-font-['Inter'] tw-text-sm tw-font-medium" style={{ color: WEAVIATE }}>· {chart.better}</span>
      </figcaption>
      <p className="!tw-mb-0 !tw-mt-1 tw-font-['Inter'] tw-text-sm" style={{ color: BODY }}>{chart.subtitle}</p>
      <div className="tw-mt-3 tw-flex tw-gap-5 tw-font-['Inter'] tw-text-xs" style={{ color: BODY }}>
        <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-full" style={{ backgroundColor: chart.competitor.color }} />{chart.competitor.name}</span>
        <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-full" style={{ backgroundColor: WEAVIATE }} />Weaviate</span>
      </div>
      <div ref={chartRef} className="tw-mt-4 tw-w-full">
        <svg viewBox={`0 0 ${width} ${HEIGHT}`} className="tw-block tw-w-full" role="presentation" aria-hidden="true">
          {ticks.map((tick) => {
            const tickY = y(tick);
            return (
              <g key={tick}>
                <line x1={LEFT} x2={width - right} y1={tickY} y2={tickY} stroke={GRID} />
                <text x={LEFT - 10} y={tickY + 4} fill={MUTED} fontSize="11" fontFamily="monospace" textAnchor="end">{tick.toLocaleString("en-US")}</text>
              </g>
            );
          })}
          <path d={weaviatePath} fill="none" stroke={WEAVIATE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d={competitorPath} fill="none" stroke={chart.competitor.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {chart.points.map((point, index) => {
            const isFirst = index === 0;
            const wx = xs[index] + (isFirst ? -4 : 0);
            const competitorX = xs[index] + (isFirst ? 4 : 0);
            return (
              <g key={point.label}>
                <circle cx={wx} cy={y(point.weaviate)} r="4" fill={WEAVIATE} />
                <circle cx={competitorX} cy={y(point.competitor)} r="4" fill={chart.competitor.color} />
                <text x={xs[index]} y={HEIGHT - 16} fill={BODY} fontSize="12" fontFamily="monospace" textAnchor="middle">{point.label}</text>
                {isFirst ? (
                  <text x={xs[index] + 14} y={Math.max(y(point.weaviate), y(point.competitor)) + 25} fill={HEADING} fontSize="12" fontFamily="Inter, sans-serif">
                    {point.weaviate} vs. {point.competitor}
                  </text>
                ) : null}
              </g>
            );
          })}
          <text x={xs[xs.length - 1] + 12} y={Math.max(TOP + 14, y(lastPoint.weaviate) - 10)} fill={WEAVIATE} fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
            {lastPoint.weaviate.toLocaleString("en-US")}/s Weaviate
          </text>
          <text x={xs[xs.length - 1] + 12} y={y(lastPoint.competitor) + 18} fill={chart.competitor.color} fontSize="12" fontFamily="Inter, sans-serif">
            {lastPoint.competitor}/s {chart.competitor.name}
          </text>
        </svg>
      </div>
      <table className="tw-sr-only">
        <caption>{chart.title} — {chart.subtitle}</caption>
        <thead><tr><th>Threads</th><th>Weaviate</th><th>{chart.competitor.name}</th></tr></thead>
        <tbody>{chart.points.map((point) => <tr key={point.label}><th>{point.label}</th><td>{point.weaviate}</td><td>{point.competitor}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}
