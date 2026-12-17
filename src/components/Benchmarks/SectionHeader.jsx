import React from "react";
import { BODY, HEADING, WEAVIATE } from "./tokens";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  intro,
  badge,
  id,
}) {
  return (
    <header className="tw-mb-8 tw-max-w-4xl">
      {eyebrow || badge ? (
        <div className="tw-mb-4 tw-flex tw-flex-wrap tw-items-center tw-gap-3">
          {eyebrow ? (
            <p
              className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-sm tw-font-semibold tw-uppercase tw-tracking-[0.12em]"
              style={{ color: WEAVIATE }}
            >
              {eyebrow}
            </p>
          ) : null}
          {badge ? (
          <span className="tw-rounded-full tw-border tw-border-[#5DE897]/50 tw-px-3 tw-py-1 tw-font-mono tw-text-xs tw-text-[#DDEBF2]">
            {badge}
          </span>
          ) : null}
        </div>
      ) : null}
      <h2
        id={id}
        className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold !tw-leading-tight md:tw-text-4xl"
        style={{ color: HEADING }}
      >
        {highlight && title.includes(highlight) ? (
          <>
            {title.slice(0, title.indexOf(highlight))}
            <span style={{ color: WEAVIATE }}>{highlight}</span>
            {title.slice(title.indexOf(highlight) + highlight.length)}
          </>
        ) : title}
      </h2>
      {intro ? (
        <p
          className="!tw-mb-0 !tw-mt-5 tw-font-['Inter'] tw-text-base tw-leading-relaxed"
          style={{ color: BODY }}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}
