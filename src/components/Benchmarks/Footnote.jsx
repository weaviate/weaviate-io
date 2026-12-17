import React from "react";

export default function Footnote({ children }) {
  return (
    <p className="!tw-mb-0 !tw-mt-5 tw-font-['Inter'] tw-text-xs tw-leading-relaxed tw-text-[#A5AFBF]">
      {children}
    </p>
  );
}
