import React from "react";
import { BODY, HEADING, WEAVIATE } from "./tokens";

function ScoreDots({ score, color, label }) {
  return (
    <span className="tw-flex tw-items-center tw-gap-1.5" role="group">
      <span className="tw-sr-only">{label}: {score} of 3</span>
      {[1, 2, 3].map((dot) => {
        const filled = dot <= score;
        return (
          <span
            key={dot}
            aria-hidden="true"
            className="tw-h-[10px] tw-w-[10px] tw-rounded-full tw-border-[1.5px]"
            style={{
              borderColor: color,
              backgroundColor: filled ? color : "transparent",
              opacity: filled ? 1 : 0.6,
            }}
          />
        );
      })}
    </span>
  );
}

export default function WorkloadMatrix({ workloads, competitor }) {
  return (
    <section className="tw-mt-8 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5 md:tw-p-7" aria-labelledby="workload-matrix-title">
      <h3 id="workload-matrix-title" className="!tw-mb-5 !tw-mt-0 tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-semibold" style={{ color: WEAVIATE }}>
        Best fit by workload
      </h3>
      <div className="tw-overflow-x-auto">
        <table className="!tw-m-0 !tw-w-full !tw-table !tw-border-0 tw-min-w-[920px]">
          <colgroup>
            <col style={{ width: "180px" }} />
            {workloads.columns.map((column) => <col key={column.title} />)}
          </colgroup>
          <thead>
            <tr className="!tw-border-0 !tw-bg-transparent">
              <th className="!tw-border-0 !tw-bg-transparent !tw-p-3 tw-text-left tw-font-mono tw-text-xs tw-font-medium tw-text-[#A5AFBF]">WORKLOAD</th>
              {workloads.columns.map((column) => (
                <th key={column.title} className="!tw-border-0 !tw-bg-transparent !tw-p-3 tw-text-left">
                  <span className="tw-block tw-whitespace-normal tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-normal-case" style={{ color: HEADING }}>{column.title}</span>
                  <span className="tw-mt-1 tw-block tw-whitespace-normal tw-font-['Inter'] tw-text-xs tw-font-normal tw-normal-case" style={{ color: BODY }}>{column.subtitle}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="!tw-border-0 !tw-bg-transparent">
              <th scope="row" className="!tw-border-0 !tw-bg-transparent !tw-p-3 tw-text-left">
                <span className="tw-flex tw-items-center tw-gap-3 tw-font-['Inter'] tw-text-sm tw-font-semibold" style={{ color: WEAVIATE }}>
                  <span className="tw-h-2.5 tw-w-2.5 tw-rounded-full" style={{ backgroundColor: WEAVIATE }} aria-hidden="true" />
                  Weaviate
                </span>
              </th>
              {workloads.weaviate.map((score, index) => (
                <td key={workloads.columns[index].title} className="!tw-border-0 !tw-bg-transparent !tw-p-3">
                  <ScoreDots score={score} color={WEAVIATE} label={`Weaviate, ${workloads.columns[index].title}`} />
                </td>
              ))}
            </tr>
            <tr className="!tw-border-0 !tw-bg-transparent">
              <th scope="row" className="!tw-border-0 !tw-bg-transparent !tw-p-3 tw-text-left">
                <span className="tw-flex tw-items-center tw-gap-3 tw-font-['Inter'] tw-text-sm tw-font-semibold" style={{ color: HEADING }}>
                  <span className="tw-h-2.5 tw-w-2.5 tw-rounded-full" style={{ backgroundColor: competitor.color }} aria-hidden="true" />
                  {competitor.name}
                </span>
              </th>
              {workloads.competitor.map((score, index) => (
                <td key={workloads.columns[index].title} className="!tw-border-0 !tw-bg-transparent !tw-p-3">
                  <ScoreDots score={score} color={competitor.color} label={`${competitor.name}, ${workloads.columns[index].title}`} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
