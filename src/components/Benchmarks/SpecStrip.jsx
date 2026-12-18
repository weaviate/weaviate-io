import React from "react";
import { HEADING, MUTED } from "./tokens";

const RULE = "rgba(255,255,255,0.1)";

/** Figma: no card, just a rule above a row of mono labels and values. */
export default function SpecStrip({ items }) {
  return (
    <dl
      className="!tw-mb-0 !tw-mt-6 tw-grid tw-grid-cols-2 tw-gap-x-6 tw-gap-y-5 tw-pt-8 md:tw-grid-cols-4"
      style={{ borderTop: `1px solid ${RULE}` }}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt
            className="tw-font-mono tw-text-[11px] tw-font-normal tw-uppercase tw-tracking-wide"
            style={{ color: MUTED }}
          >
            {item.label}
          </dt>
          <dd
            className="!tw-m-0 !tw-mt-2 tw-font-['Inter'] tw-text-base"
            style={{ color: HEADING }}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
