import React from "react";
import { BODY } from "./tokens";

export default function Callout({ title, body, competitor }) {
  return (
    <aside className="tw-rounded-r-2xl tw-border-y tw-border-r tw-border-white/10 tw-border-l-[3px] tw-bg-[#1a1a1a] tw-p-6" style={{ borderLeftColor: competitor.color }}>
      <h3 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold" style={{ color: competitor.color }}>{title}</h3>
      <p className="!tw-mb-0 !tw-mt-3 tw-font-['Inter'] tw-leading-relaxed" style={{ color: BODY }}>{body}</p>
    </aside>
  );
}
