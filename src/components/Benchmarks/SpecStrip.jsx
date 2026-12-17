import React from "react";
import { BODY, HEADING } from "./tokens";

export default function SpecStrip({ items }) {
  return (
    <dl className="!tw-m-0 tw-grid tw-grid-cols-2 tw-gap-5 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-5 md:tw-grid-cols-4 md:tw-p-6">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="tw-font-mono tw-text-[10px] tw-font-semibold tw-tracking-[0.12em]" style={{ color: HEADING }}>{item.label}</dt>
          <dd className="!tw-m-0 !tw-mt-2 tw-font-['Inter'] tw-text-sm tw-leading-relaxed" style={{ color: BODY }}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
