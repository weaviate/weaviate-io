import React from "react";
import { BODY, HEADING, MUTED, WEAVIATE } from "./tokens";

function WinnerMark({ color, label }) {
  return (
    <span
      className="tw-mr-2 tw-inline-flex tw-h-5 tw-w-5 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-border"
      style={{ color, borderColor: color }}
      aria-label={`${label} winner`}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        <path d="m3.5 8 3 3 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function WorkloadPills({ items, selected, competitor }) {
  return (
    <div className="tw-flex tw-flex-wrap tw-gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="tw-rounded-full tw-px-2.5 tw-py-1 tw-font-['Inter'] tw-text-xs"
          style={{
            backgroundColor: selected ? competitor.pillBg : "rgba(255,255,255,0.05)",
            color: selected ? HEADING : BODY,
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ComparisonTable({ rows, competitor }) {
  return (
    <>
      <div className="tw-hidden md:tw-block">
        <table className="!tw-m-0 !tw-w-full !tw-table !tw-border-0">
          <thead>
            <tr className="!tw-border-0 !tw-bg-transparent">
              <th className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-text-left tw-font-mono tw-text-xs tw-font-medium tw-text-[#A5AFBF]">WHAT MATTERS</th>
              <th className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-text-left">
                <span className="tw-rounded-full tw-bg-[#5DE897]/10 tw-px-3 tw-py-1 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-text-[#5DE897]">Weaviate</span>
              </th>
              <th className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-text-left">
                <span className="tw-rounded-full tw-px-3 tw-py-1 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold" style={{ backgroundColor: competitor.pillBg, color: HEADING }}>{competitor.name}</span>
              </th>
              <th className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-text-left tw-font-mono tw-text-xs tw-font-medium tw-text-[#A5AFBF]">MATTERS FOR</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.metric} className="!tw-border-0 !tw-bg-transparent">
                <td className="!tw-border-0 !tw-bg-transparent !tw-p-4">
                  <p className="!tw-m-0 tw-font-['Inter'] tw-text-sm tw-font-semibold" style={{ color: HEADING }}>{row.metric}</p>
                  <span className="tw-mt-1 tw-inline-block tw-font-mono tw-text-[10px] tw-tracking-wide" style={{ color: MUTED }}>{row.method}</span>
                </td>
                <td className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-font-['Inter'] tw-text-sm">
                  {row.winner === "weaviate" ? <span className="tw-flex tw-items-center tw-font-semibold" style={{ color: WEAVIATE }}><WinnerMark color={WEAVIATE} label="Weaviate" />{row.weaviate}</span> : <span style={{ color: BODY }}>{row.weaviate}</span>}
                </td>
                <td className="!tw-border-0 !tw-bg-transparent !tw-p-4 tw-font-['Inter'] tw-text-sm">
                  {row.winner === "competitor" ? <span className="tw-flex tw-items-center tw-font-semibold" style={{ color: HEADING }}><WinnerMark color={competitor.color} label={competitor.name} />{row.competitor}</span> : <span style={{ color: BODY }}>{row.competitor}</span>}
                </td>
                <td className="!tw-border-0 !tw-bg-transparent !tw-p-4">
                  <WorkloadPills items={row.workloads} selected={row.winner === "competitor"} competitor={competitor} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="tw-grid tw-gap-3 md:tw-hidden">
        {rows.map((row) => (
          <article key={row.metric} className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5">
            <p className="!tw-m-0 tw-font-['Inter'] tw-font-semibold" style={{ color: HEADING }}>{row.metric}</p>
            <p className="!tw-mb-3 !tw-mt-1 tw-font-mono tw-text-[10px] tw-tracking-wide" style={{ color: MUTED }}>{row.method}</p>
            <p className="!tw-mb-2 !tw-mt-0 tw-flex tw-items-center tw-gap-2 tw-font-['Inter'] tw-text-sm">
              <span className="tw-w-24 tw-shrink-0 tw-font-semibold tw-text-[#5DE897]">Weaviate</span>
              {row.winner === "weaviate" ? <WinnerMark color={WEAVIATE} label="Weaviate" /> : null}
              <span style={{ color: row.winner === "weaviate" ? WEAVIATE : BODY }}>{row.weaviate}</span>
            </p>
            <p className="!tw-m-0 tw-flex tw-items-center tw-gap-2 tw-font-['Inter'] tw-text-sm">
              <span className="tw-w-24 tw-shrink-0 tw-font-semibold" style={{ color: HEADING }}>{competitor.name}</span>
              {row.winner === "competitor" ? <WinnerMark color={competitor.color} label={competitor.name} /> : null}
              <span style={{ color: row.winner === "competitor" ? HEADING : BODY }}>{row.competitor}</span>
            </p>
            <div className="tw-mt-4">
              <WorkloadPills items={row.workloads} selected={row.winner === "competitor"} competitor={competitor} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
