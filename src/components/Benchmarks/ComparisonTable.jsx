import React from "react";
import { BODY, HEADING, MUTED, WEAVIATE } from "./tokens";

// Local design values that were previously hard-coded inline.
const TABLE_BORDER = "#6E6B91";
const LABEL = "#A5AFBF";
const ROW_DIVIDER = "rgba(255,255,255,0.1)"; // matches the Figma row rule (~#2f2f2f on #1a1a1a)
const PILL_BG = "rgba(255,255,255,0.05)";

// The page's global table styles need overriding, so every cell shares this reset.
const CELL =
  "!tw-border-0 !tw-bg-transparent !tw-px-7 !tw-py-5 tw-align-middle";
const HEAD_LABEL =
  "tw-font-mono tw-text-xs tw-font-medium tw-uppercase tw-tracking-wide";
const ENGINE_PILL =
  "tw-inline-block tw-rounded-full tw-px-3 tw-py-1 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold";

function WinnerMark({ color, label }) {
  return (
    <span
      className="tw-inline-flex tw-h-5 tw-w-5 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-full"
      style={{
        color,
        backgroundColor: `color-mix(in srgb, ${color} 18%, transparent)`,
      }}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        <path
          d="m3.5 8 3 3 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="tw-sr-only">{label} wins:</span>
    </span>
  );
}

/** A result value. A fixed slot is always reserved for the mark so numbers line up whether or not they won. */
function Result({ value, isWinner, color, winnerTextColor, label }) {
  return (
    <span className="tw-flex tw-items-center tw-gap-2 tw-font-['Inter'] tw-text-base tw-tabular-nums">
      <span className="tw-flex tw-w-5 tw-shrink-0 tw-justify-center">
        {isWinner ? <WinnerMark color={color} label={label} /> : null}
      </span>
      <span
        className={isWinner ? "tw-font-semibold" : undefined}
        style={{ color: isWinner ? winnerTextColor : BODY }}
      >
        {value}
      </span>
    </span>
  );
}

function WorkloadPills({ items, highlighted, competitor }) {
  return (
    <ul className="!tw-m-0 tw-flex tw-list-none tw-flex-wrap tw-gap-2 !tw-p-0">
      {items.map((item) => (
        <li
          key={item}
          className="!tw-m-0 tw-rounded-full tw-px-2.5 tw-py-1 tw-font-['Inter'] tw-text-xs"
          style={{
            backgroundColor: highlighted ? competitor.pillBg : PILL_BG,
            color: highlighted ? HEADING : BODY,
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function results(row, competitor) {
  return {
    weaviate: {
      value: row.weaviate,
      isWinner: row.winner === "weaviate",
      color: WEAVIATE,
      winnerTextColor: WEAVIATE,
      label: "Weaviate",
    },
    competitor: {
      value: row.competitor,
      isWinner: row.winner === "competitor",
      color: competitor.color,
      winnerTextColor: HEADING,
      label: competitor.name,
    },
  };
}

function DesktopTable({ rows, competitor }) {
  return (
    <div
      className="tw-hidden tw-overflow-hidden tw-rounded-xl tw-bg-[#1a1a1a] md:tw-block"
      style={{ border: `1px solid ${TABLE_BORDER}` }}
    >
      <table className="!tw-m-0 !tw-table !tw-w-full tw-table-fixed !tw-border-0">
        <caption className="tw-sr-only">
          Weaviate compared with {competitor.name}, by metric
        </caption>
        <colgroup>
          <col className="tw-w-[30%]" />
          <col className="tw-w-[18%]" />
          <col className="tw-w-[24%]" />
          <col className="tw-w-[28%]" />
        </colgroup>
        <thead>
          <tr className="!tw-border-0 !tw-bg-transparent">
            <th
              scope="col"
              className={`${CELL} tw-text-left ${HEAD_LABEL}`}
              style={{ color: LABEL }}
            >
              What matters
            </th>
            <th scope="col" className={`${CELL} tw-text-left`}>
              <span
                className={ENGINE_PILL}
                style={{
                  backgroundColor: "rgba(93,232,151,0.1)",
                  color: WEAVIATE,
                }}
              >
                Weaviate
              </span>
            </th>
            <th scope="col" className={`${CELL} tw-text-left`}>
              <span
                className={ENGINE_PILL}
                style={{ backgroundColor: competitor.pillBg, color: HEADING }}
              >
                {competitor.name}
              </span>
            </th>
            <th
              scope="col"
              className={`${CELL} tw-text-left ${HEAD_LABEL}`}
              style={{ color: LABEL }}
            >
              Matters for
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const r = results(row, competitor);
            const divider = { borderTop: `1px solid ${ROW_DIVIDER}` };
            return (
              <tr key={row.metric} className="!tw-border-0 !tw-bg-transparent">
                <th
                  scope="row"
                  className={`${CELL} tw-text-left tw-font-normal`}
                  style={divider}
                >
                  <p
                    className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-base tw-font-semibold"
                    style={{ color: HEADING }}
                  >
                    {row.metric}
                  </p>
                  <p
                    className="!tw-m-0 !tw-mt-1.5 tw-font-mono tw-text-[11px] tw-uppercase tw-tracking-wider"
                    style={{ color: MUTED }}
                  >
                    {row.method}
                  </p>
                </th>
                <td className={CELL} style={divider}>
                  <Result {...r.weaviate} />
                </td>
                <td className={CELL} style={divider}>
                  <Result {...r.competitor} />
                </td>
                <td className={CELL} style={divider}>
                  <WorkloadPills
                    items={row.workloads}
                    highlighted={r.competitor.isWinner}
                    competitor={competitor}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MobileCards({ rows, competitor }) {
  return (
    <div className="tw-grid tw-gap-3 md:tw-hidden">
      {rows.map((row) => {
        const r = results(row, competitor);
        return (
          <article
            key={row.metric}
            className="tw-rounded-2xl tw-bg-[#1a1a1a] tw-p-5"
            style={{ border: `1px solid ${TABLE_BORDER}` }}
          >
            <h3
              className="!tw-m-0 tw-font-['Inter'] tw-text-base tw-font-semibold"
              style={{ color: HEADING }}
            >
              {row.metric}
            </h3>
            <p
              className="!tw-mb-4 !tw-mt-1 tw-font-mono tw-text-[10px] tw-uppercase tw-tracking-wide"
              style={{ color: MUTED }}
            >
              {row.method}
            </p>
            <dl className="!tw-m-0 tw-grid tw-grid-cols-[6rem_1fr] tw-items-center tw-gap-x-3 tw-gap-y-2">
              <dt
                className="tw-font-['Inter'] tw-text-sm tw-font-semibold"
                style={{ color: WEAVIATE }}
              >
                Weaviate
              </dt>
              <dd className="!tw-m-0">
                <Result {...r.weaviate} />
              </dd>
              <dt
                className="tw-font-['Inter'] tw-text-sm tw-font-semibold"
                style={{ color: HEADING }}
              >
                {competitor.name}
              </dt>
              <dd className="!tw-m-0">
                <Result {...r.competitor} />
              </dd>
            </dl>
            <div className="tw-mt-4">
              <WorkloadPills
                items={row.workloads}
                highlighted={r.competitor.isWinner}
                competitor={competitor}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function ComparisonTable({ rows, competitor }) {
  return (
    <>
      <DesktopTable rows={rows} competitor={competitor} />
      <MobileCards rows={rows} competitor={competitor} />
    </>
  );
}
