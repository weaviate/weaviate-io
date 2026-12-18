import React from "react";
import { BODY, HEADING, WEAVIATE } from "./tokens";

// Values read from the Figma prototype.
const CARD_BORDER = "rgba(165,175,191,0.22)"; // outer border and header divider
const DOT_RING = "rgba(165,175,191,0.55)"; // thin ring on every score dot, filled or not
const MAX_SCORE = 3;

// The page's global table styles need overriding, so every cell shares this reset.
const CELL =
  "!tw-border-0 !tw-bg-transparent !tw-px-4 tw-text-left tw-align-middle first:!tw-pl-7 last:!tw-pr-7";

function ScoreDots({ score, color, label }) {
  return (
    <span className="tw-flex tw-items-center tw-gap-2.5">
      <span className="tw-sr-only">
        {label}: {score} of {MAX_SCORE}
      </span>
      {Array.from({ length: MAX_SCORE }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="tw-h-3 tw-w-3 tw-shrink-0 tw-rounded-full"
          style={{
            border: `1px solid ${DOT_RING}`,
            backgroundColor: i < score ? color : "transparent",
          }}
        />
      ))}
    </span>
  );
}

function EngineRow({ name, color, scores, columns }) {
  return (
    <tr className="!tw-border-0 !tw-bg-transparent">
      <th scope="row" className={`${CELL} !tw-py-4 tw-font-normal`}>
        <span
          className="tw-flex tw-items-center tw-gap-2.5 tw-whitespace-nowrap tw-font-['Inter'] tw-text-[15px]"
          style={{ color: HEADING }}
        >
          <span
            className="tw-h-2.5 tw-w-2.5 tw-shrink-0 tw-rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          {name}
        </span>
      </th>
      {scores.map((score, i) => (
        <td key={columns[i].title} className={`${CELL} !tw-py-4`}>
          <ScoreDots
            score={score}
            color={color}
            label={`${name}, ${columns[i].title}`}
          />
        </td>
      ))}
    </tr>
  );
}

export default function WorkloadMatrix({ workloads, competitor }) {
  const { columns } = workloads;

  return (
    <section
      className="tw-mt-8 tw-overflow-hidden tw-rounded-2xl tw-bg-[#1a1a1a]"
      style={{ border: `1px solid ${CARD_BORDER}` }}
      aria-labelledby="workload-matrix-title"
    >
      <div className="tw-overflow-x-auto">
        <table className="!tw-m-0 !tw-table !tw-w-full tw-min-w-[880px] tw-table-fixed !tw-border-0">
          <colgroup>
            <col style={{ width: "180px" }} />
            {columns.map((column) => (
              <col key={column.title} />
            ))}
          </colgroup>
          <thead>
            <tr
              className="!tw-border-0 !tw-bg-transparent"
              style={{ borderBottom: `1px solid ${CARD_BORDER}` }}
            >
              <td className={`${CELL} !tw-py-6`}>
                <h3
                  id="workload-matrix-title"
                  className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold tw-leading-snug"
                  style={{ color: WEAVIATE }}
                >
                  Best fit by workload
                </h3>
              </td>
              {columns.map((column) => (
                <th
                  key={column.title}
                  scope="col"
                  className={`${CELL} !tw-py-6 tw-font-normal tw-normal-case`}
                >
                  <span
                    className="tw-block tw-font-['Plus_Jakarta_Sans'] tw-text-base tw-font-semibold"
                    style={{ color: HEADING }}
                  >
                    {column.title}
                  </span>
                  <span
                    className="tw-mt-1 tw-block tw-font-['Inter'] tw-text-sm"
                    style={{ color: BODY }}
                  >
                    {column.subtitle}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&>tr:first-child>*]:!tw-pt-6 [&>tr:last-child>*]:!tw-pb-6">
            <EngineRow
              name="Weaviate"
              color={WEAVIATE}
              scores={workloads.weaviate}
              columns={columns}
            />
            <EngineRow
              name={competitor.name}
              color={competitor.color}
              scores={workloads.competitor}
              columns={columns}
            />
          </tbody>
        </table>
      </div>
    </section>
  );
}
