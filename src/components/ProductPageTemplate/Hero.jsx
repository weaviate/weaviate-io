import React from "react";
import Link from "@docusaurus/Link";

export default function Hero({
  eyebrow,
  title = "Engram:",
  subtitle = "Memory Built for AI Agents",
  description = "A fully managed memory and context service purpose-built to help agents remember, learn, and improve over time",
  primaryCta = {
    label: "Get started",
    to: "https://console.weaviate.io/signup",
  },
  secondaryCta = {
    label: "Documentation",
    to: "https://docs.weaviate.io/engram",
  },
  belowCtaLink,
  mediaPanel = true,
  media = (
    <img
      src="/img/site/2026/engram-diagram-hero.svg"
      alt="Engram memory architecture diagram"
      className="tw-h-auto tw-w-full tw-rounded-2xl"
    />
  ),
}) {
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-grid tw-items-center tw-gap-8 lg:tw-grid-cols-[1.1fr_0.9fr] lg:tw-gap-20">
          <div>
            {eyebrow && (
              <p className="tw-mb-8 tw-font-['Plus_Jakarta_Sans'] tw-text-base tw-font-semibold tw-uppercase tw-text-[#43E2C5]">
                {eyebrow}
              </p>
            )}
            <h1 className="tw-mb-8 tw-font-['Plus_Jakarta_Sans'] tw-text-[3rem] tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#EDF4FF]">
              <span className="tw-block tw-bg-[linear-gradient(48deg,#00FE6B_13.81%,#00B7E2_92.18%)] tw-bg-clip-text tw-text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                {title}
              </span>

              <span className="tw-block tw-text-[#DDEBF2]">{subtitle}</span>
            </h1>

            <p className="tw-mb-8 tw-max-w-2xl tw-font-['Inter'] tw-text-xl tw-leading-relaxed tw-text-[#b8c4d4] md:tw-mb-12 md:tw-text-2xl">
              {description}
            </p>

            <div className="tw-flex tw-flex-wrap tw-gap-4">
              <a
                href={primaryCta.to}
                className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-bg-[linear-gradient(48deg,_#00FE6B_13.81%,_#00B7E2_92.18%)] tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-[#111111] tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-bg-white hover:tw-no-underline"
              >
                {primaryCta.label}
              </a>

              <a
                href={secondaryCta.to}
                className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-white/40 tw-bg-transparent tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-white tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-border-white hover:tw-bg-white/10 hover:tw-no-underline"
              >
                {secondaryCta.label}
              </a>
            </div>
            {belowCtaLink && (
              <p className="tw-mb-0 tw-mt-6">
                <Link
                  to={belowCtaLink.to}
                  className="tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-[#43E2C5] tw-underline hover:tw-text-white"
                >
                  {belowCtaLink.label}
                </Link>
              </p>
            )}
          </div>

          <div className="tw-relative tw-flex tw-items-center lg:tw-justify-end">
            {mediaPanel ? (
              <div className="tw-relative tw-rounded-[1.875rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-4 md:tw-p-6">
                {media}
              </div>
            ) : (
              media
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
