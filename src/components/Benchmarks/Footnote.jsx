import React from "react";
import { MUTED } from "./tokens";

export default function Footnote({ children }) {
  if (!children) return null;
  return (
    <p
      className="!tw-mb-0 !tw-mt-5 tw-max-w-[80rem] tw-font-['Inter'] tw-text-sm tw-leading-relaxed"
      style={{ color: MUTED }}
    >
      {children}
    </p>
  );
}
