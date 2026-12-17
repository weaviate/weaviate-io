import React from "react";
import { BODY, GRID, HEADING, MUTED, WEAVIATE } from "./tokens";
import { formatValue, linearScale, log10Scale, useChartWidth } from "./chartUtils";

const TOP = 14;
const ROW_HEIGHT = 48;
const AXIS_HEIGHT = 36;

function Legend({ competitor }) {
  return (
    <div className="tw-mt-3 tw-flex tw-flex-wrap tw-gap-5 tw-font-['Inter'] tw-text-xs" style={{ color: BODY }}>
      <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-sm" style={{ backgroundColor: competitor.color }} />{competitor.name}</span>
      <span className="tw-flex tw-items-center tw-gap-2"><i className="tw-h-2.5 tw-w-2.5 tw-rounded-sm" style={{ backgroundColor: WEAVIATE }} />Weaviate</span>
    </div>
  );
}

function rowName(row, competitor) {
  if (row.label) return row.label;
  if (row.series === "competitor") return row.variant ? `${competitor.name}, ${row.variant}` : competitor.name;
  return "Weaviate";
}

export default function HBarChart({ chart, competitor }) {
  const [chartRef, width] = useChartWidth();
  const left = width < 440 ? 170 : 210;
  const right = width < 440 ? 52 : 62;
  const plotWidth = width - left - right;
  const plotBottom = TOP + chart.rows.length * ROW_HEIGHT;
  const ticks = chart.ticks ?? Array.from({ length: Math.floor((chart.max - (chart.min ?? 0)) / chart.step) + 1 }, (_, index) => (chart.min ?? 0) + index * chart.step);
  const scale = (value) => chart.scale === "log"
    ? log10Scale(value, chart.min, chart.max, plotWidth)
    : linearScale(value, chart.min ?? 0, chart.max, plotWidth);
  const description = chart.rows.map((row) => `${rowName(row, competitor)} ${formatValue(row.value, chart.unit ?? "")}`).join(", ");
  const axisValue = (value) => chart.unit === "%" ? `${value}%` : formatValue(value, chart.unit === "s" ? " s" : chart.unit ?? "");

  return (
    <figure className="tw-m-0 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5 md:tw-p-6" role="img" aria-label={`${chart.title}. ${chart.better}. ${description}.`}>
      <figcaption className="tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold" style={{ color: HEADING }}>
        {chart.title} <span className="tw-font-['Inter'] tw-text-sm tw-font-medium" style={{ color: WEAVIATE }}>· {chart.better}</span>
      </figcaption>
      <p className="!tw-mb-0 !tw-mt-1 tw-font-['Inter'] tw-text-sm" style={{ color: BODY }}>{chart.subtitle}</p>
      <Legend competitor={competitor} />
      <div ref={chartRef} className="tw-mt-4 tw-w-full">
        <svg viewBox={`0 0 ${width} ${plotBottom + AXIS_HEIGHT}`} className="tw-block tw-w-full" role="presentation" aria-hidden="true">
          {ticks.map((tick) => {
            const x = left + scale(tick);
            return (
              <g key={tick}>
                <line x1={x} x2={x} y1={TOP} y2={plotBottom} stroke={GRID} strokeWidth="1" />
                <text x={x} y={plotBottom + 19} fill={MUTED} fontSize="11" fontFamily="monospace" textAnchor="middle">{axisValue(tick)}</text>
              </g>
            );
          })}
          {chart.rows.map((row, index) => {
            const y = TOP + index * ROW_HEIGHT + 9;
            const color = row.series === "weaviate" ? WEAVIATE : competitor.color;
            const barWidth = row.value === 0 ? 3 : Math.max(3, scale(row.value));
            const labelX = Math.min(left + barWidth + 8, width - 2);
            return (
              <g key={`${row.series}-${row.variant ?? row.label ?? index}`}>
                <text x={left - 12} y={y + 16} fill={row.emphasize ? HEADING : BODY} fontSize="12" fontFamily="Inter, sans-serif" fontWeight={row.emphasize ? "700" : "400"} textAnchor="end">{rowName(row, competitor)}</text>
                <rect x={left} y={y} width={barWidth} height="20" rx="4" fill={color} />
                <text x={labelX} y={y + 15} fill={HEADING} fontSize="12" fontFamily="Inter, sans-serif">{formatValue(row.value, chart.unit === "%" ? "%" : chart.unit === "s" ? " s" : chart.unit ?? "")}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <table className="tw-sr-only">
        <caption>{chart.title} — {chart.subtitle}</caption>
        <thead><tr><th>Engine</th><th>Value</th></tr></thead>
        <tbody>{chart.rows.map((row, index) => <tr key={`${row.series}-${index}`}><th>{rowName(row, competitor)}</th><td>{formatValue(row.value, chart.unit ?? "")}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}
