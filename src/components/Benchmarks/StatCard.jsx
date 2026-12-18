import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const IMG = "/img/site/2026";

function Placeholder({ name, className = "" }) {
  return (
    <div
      role="img"
      aria-label={`${name} placeholder`}
      className={`tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-lg tw-border tw-border-white/20 tw-font-mono tw-text-[9px] tw-text-[#A5AFBF] ${className}`}
    >
      {name}
    </div>
  );
}

export function Tile({ name, className = "", assetAvailable = false }) {
  const src = useBaseUrl(`${IMG}/${name}.svg`);
  return assetAvailable ? (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width="48"
      height="48"
      className={className}
    />
  ) : (
    <Placeholder name={name} className={className} />
  );
}

const HEADING_TEXT =
  "!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-font-semibold tw-leading-snug";
const SUPPORT_TEXT = "!tw-mb-0 tw-font-['Inter'] tw-text-sm tw-leading-relaxed";

/**
 * Two layouts, both from the Figma:
 * - hero (stat.title set): value, small grey label, divider, title, grey subtitle
 * - section (no title):    value, semibold label, small grey detail
 */
export default function StatCard({ stat, icon = false }) {
  const isHero = Boolean(stat.title);

  return (
    <article className="tw-flex tw-h-full tw-flex-col tw-rounded-2xl tw-bg-[#1a1a1a] tw-p-7">
      {icon ? (
        <Tile
          name={stat.icon}
          className="tw-mb-5"
          assetAvailable={stat.iconAvailable}
        />
      ) : null}

      <p
        className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold tw-leading-none tw-tabular-nums md:tw-text-5xl"
        style={{ color: WEAVIATE }}
      >
        {stat.value}
      </p>

      {isHero ? (
        <>
          <p className={`${SUPPORT_TEXT} !tw-mt-2`} style={{ color: BODY }}>
            {stat.label}
          </p>
          <hr className="!tw-my-5 !tw-h-px !tw-border-0 tw-bg-white/10" />
          <h3
            className={`${HEADING_TEXT} tw-text-lg`}
            style={{ color: HEADING }}
          >
            {stat.title}
          </h3>
          <p className={`${SUPPORT_TEXT} !tw-mt-1`} style={{ color: BODY }}>
            {stat.subtitle}
          </p>
        </>
      ) : (
        <>
          <h3
            className={`${HEADING_TEXT} !tw-mt-4 tw-text-base`}
            style={{ color: HEADING }}
          >
            {stat.label}
          </h3>
          {stat.detail ? (
            <p className={`${SUPPORT_TEXT} !tw-mt-1.5`} style={{ color: BODY }}>
              {stat.detail}
            </p>
          ) : null}
        </>
      )}
    </article>
  );
}
