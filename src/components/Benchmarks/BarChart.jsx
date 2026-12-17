import React from "react";
import { BODY, GRID, HEADING, MUTED, WEAVIATE } from "./tokens";
import { formatValue, linearScale, useChartWidth } from "./chartUtils";

const VIEW_HEIGHT = 280;
const LEFT = 58;
const RIGHT = 18;
const TOP = 18;
const BOTTOM = 55;

function ChartLegend({ competitor }) {
  return (
    <div className="tw-mt-3 tw-flex tw-flex-wrap tw-gap-5 tw-font-['Inter'] tw-text-xs" style={{ color: BODY }}>
      <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-sm" style={{ backgroundColor: competitor.color }} />{competitor.name}</span>
      <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-sm" style={{ backgroundColor: WEAVIATE }} />Weaviate</span>
    </div>
  );
}

function seriesName(series, competitor) {
  return series === "competitor" ? competitor.name : "Weaviate";
}

export default function BarChart({ chart, competitor }) {
  const [chartRef, width] = useChartWidth();
  const plotWidth = width - LEFT - RIGHT;
  const plotHeight = VIEW_HEIGHT - TOP - BOTTOM;
  const groupWidth = plotWidth / chart.categories.length;
  const maxBars = Math.max(...chart.categories.map((category) => category.values.length));
  const barWidth = Math.min(40, Math.max(22, groupWidth / (maxBars * 2.4)));
  const barGap = 10;
  const groupBarsWidth = maxBars * barWidth + (maxBars - 1) * barGap;
  const ticks = Array.from({ length: Math.floor(chart.max / chart.step) + 1 }, (_, index) => index * chart.step);
  const chartLabel = chart.categories
    .map(({ label, values }) => `${label}: ${values.map(({ series, value }) => `${seriesName(series, competitor)} ${formatValue(value)}`).join(", ")}`)
    .join("; ");

  return (
    <figure className="tw-m-0 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5 md:tw-p-6" role="img" aria-label={`${chart.title}. ${chart.better}. ${chartLabel}.`}>
      <figcaption className="tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold" style={{ color: HEADING }}>
        {chart.title} <span className="tw-font-['Inter'] tw-text-sm tw-font-medium" style={{ color: WEAVIATE }}>· {chart.better}</span>
      </figcaption>
      <p className="!tw-mb-0 !tw-mt-1 tw-font-['Inter'] tw-text-sm" style={{ color: BODY }}>{chart.subtitle}</p>
      <ChartLegend competitor={competitor} />
      <div ref={chartRef} className="tw-mt-4 tw-w-full">
        <svg viewBox={`0 0 ${width} ${VIEW_HEIGHT}`} className="tw-block tw-w-full" role="presentation" aria-hidden="true">
          {ticks.map((tick) => {
            const y = TOP + plotHeight - linearScale(tick, 0, chart.max, plotHeight);
            return (
              <g key={tick}>
                <line x1={LEFT} x2={width - RIGHT} y1={y} y2={y} stroke={GRID} strokeWidth="1" />
                <text x={LEFT - 10} y={y + 4} fill={MUTED} fontSize="11" fontFamily="monospace" textAnchor="end">{tick.toLocaleString("en-US")}</text>
              </g>
            );
          })}
          {chart.categories.map((category, categoryIndex) => {
            const center = LEFT + groupWidth * (categoryIndex + 0.5);
            return (
              <g key={category.label}>
                {category.values.map((item, itemIndex) => {
                  const x = center - groupBarsWidth / 2 + itemIndex * (barWidth + barGap);
                  const height = linearScale(item.value, 0, chart.max, plotHeight);
                  const visibleHeight = Math.max(item.value > 0 ? 3 : 0, height);
                  const y = TOP + plotHeight - visibleHeight;
                  const inside = visibleHeight >= 36;
                  const labelY = inside ? y + 18 : Math.max(TOP + 12, y - 7);
                  const color = item.series === "weaviate" ? WEAVIATE : competitor.color;
                  return (
                    <g key={`${category.label}-${item.series}`}>
                      {item.value > 0 ? <rect x={x} y={y} width={barWidth} height={visibleHeight} rx="4" fill={color} /> : null}
                      <text x={x + barWidth / 2} y={labelY} fill={inside ? (item.series === "weaviate" ? "#111111" : "#FFFFFF") : HEADING} fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">
                        {formatValue(item.value)}
                      </text>
                    </g>
                  );
                })}
                <text x={center} y={VIEW_HEIGHT - 19} fill={BODY} fontSize="13" fontFamily="Inter, sans-serif" textAnchor="middle">{category.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <table className="tw-sr-only">
        <caption>{chart.title} — {chart.subtitle}</caption>
        <thead><tr><th>Workload</th><th>Engine</th><th>Value</th></tr></thead>
        <tbody>
          {chart.categories.flatMap(({ label, values }) => values.map((item) => (
            <tr key={`${label}-${item.series}`}><th>{label}</th><td>{seriesName(item.series, competitor)}</td><td>{formatValue(item.value)}</td></tr>
          )))}
        </tbody>
      </table>
    </figure>
  );
}
