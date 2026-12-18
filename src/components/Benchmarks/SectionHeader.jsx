import React from "react";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const SEPARATOR = " · ";

/** "Performance & Scalability · Independent benchmark" → green lead, grey remainder. */
function Eyebrow({ text }) {
  const [lead, ...rest] = text.split(SEPARATOR);
  return (
    <p className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-[15px] tw-font-normal tw-uppercase tw-leading-none">
      <span style={{ color: WEAVIATE }}>{lead}</span>
      {rest.length ? (
        <span style={{ color: BODY }}>
          {SEPARATOR}
          {rest.join(SEPARATOR)}
        </span>
      ) : null}
    </p>
  );
}

function Title({ title, highlight }) {
  const start = highlight ? title.indexOf(highlight) : -1;
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span style={{ color: WEAVIATE }}>{highlight}</span>
      {title.slice(start + highlight.length)}
    </>
  );
}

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
        <div className="tw-mb-5 tw-flex tw-flex-wrap tw-items-center tw-gap-x-5 tw-gap-y-2">
          {eyebrow ? <Eyebrow text={eyebrow} /> : null}
          {badge ? (
            <span
              className="tw-rounded-full tw-px-3 tw-py-1.5 tw-font-mono tw-text-xs tw-leading-none"
              style={{ color: WEAVIATE, border: `1px solid ${WEAVIATE}` }}
            >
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
        <Title title={title} highlight={highlight} />
      </h2>
      {intro ? (
        <p
          className="!tw-mb-0 !tw-mt-4 tw-font-['Inter'] tw-text-base tw-leading-relaxed md:tw-text-[17px]"
          style={{ color: BODY }}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}
