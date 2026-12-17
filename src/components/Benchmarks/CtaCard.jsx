import React from "react";
import { BODY, HEADING } from "./tokens";

export default function CtaCard({ cta, embedded = false }) {
  const href = typeof cta.href === "string" ? cta.href.trim() : "";
  const hasHref = Boolean(href) && !/^[A-Z0-9_]+$/.test(href) && !/^javascript:/i.test(href);
  if (!hasHref) {
    console.warn(`[Benchmarks] Missing CTA URL for "${cta.title}"; hiding the CTA button.`);
  }

  const content = (
    <div className="tw-flex tw-flex-col tw-items-start tw-gap-6 tw-rounded-2xl tw-border tw-border-[#5DE897]/30 tw-bg-[#1a1a1a] tw-p-7 md:tw-flex-row md:tw-items-center md:tw-justify-between md:tw-p-10">
      <div className="tw-max-w-2xl">
        <h3 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-2xl tw-font-semibold" style={{ color: HEADING }}>{cta.title}</h3>
        <p className="!tw-mb-0 !tw-mt-3 tw-font-['Inter'] tw-leading-relaxed" style={{ color: BODY }}>{cta.body}</p>
      </div>
      {hasHref ? (
        <a
          href={href}
          className="tw-inline-flex tw-min-h-[54px] tw-w-full tw-items-center tw-justify-center tw-rounded-md tw-bg-[#5DE897] tw-px-8 tw-font-['Inter'] tw-font-semibold tw-text-[#111111] tw-no-underline tw-underline-offset-4 hover:tw-bg-[#76f0a7] hover:tw-text-[#111111] focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4 focus-visible:tw-outline-[#5DE897] md:tw-w-auto"
        >
          {cta.label}
        </a>
      ) : null}
    </div>
  );

  if (embedded) return content;

  return (
    <section className="tw-bg-[#111111] tw-py-16 tw-text-white md:tw-py-20">
      <div className="container">{content}</div>
    </section>
  );
}
