import React from "react";
import Link from "@docusaurus/Link";

export default function Hero() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-pb-8 tw-pt-8 md:tw-pb-10 md:tw-pt-16 lg:tw-pb-12 lg:tw-pt-10">
      <div className="tw-mx-auto tw-max-w-7xl">
        <div className="tw-relative tw-min-h-[400px] tw-overflow-hidden tw-rounded-[34px] tw-border tw-border-white/10 tw-bg-[#111111] tw-px-6 tw-py-8 tw-shadow-[0_20px_80px_rgba(0,0,0,0.32)] md:tw-min-h-[450px] md:tw-px-10 md:tw-py-10 lg:tw-min-h-[450px] lg:tw-px-16 lg:tw-py-12">
          <img
            src="/img/site/2026/weaviate-home-26-1280.jpg"
            alt=""
            aria-hidden="true"
            width="1280"
            height="720"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover"
          />

          <div
            className="tw-absolute tw-inset-0 tw-bg-[linear-gradient(180deg,rgba(0,0,0,0.14)_0%,rgba(0,0,0,0.1)_38%,rgba(0,0,0,0.2)_100%)]"
            aria-hidden="true"
          />

          <div className="tw-relative tw-flex tw-min-h-[360px] tw-items-center tw-justify-center md:tw-min-h-[380px] lg:tw-min-h-[400px]">
            <div className="tw-mx-auto tw-max-w-[880px] tw-text-center">
              <Link
                to="/case-studies/booking"
                className="tw-inline-flex tw-items-center tw-gap-3 tw-rounded-full tw-border tw-border-white/20 tw-bg-[rgba(150,180,200,0.16)] tw-px-3 tw-py-2 tw-backdrop-blur-md tw-shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] tw-no-underline tw-transition-all tw-duration-200 hover:tw-border-white/30 hover:tw-bg-[rgba(150,180,200,0.22)] hover:tw-no-underline"
              >
                <span className="tw-inline-flex tw-items-center tw-rounded-full tw-bg-[#0B1114] tw-px-3 tw-py-1 tw-text-[11px] tw-font-semibold tw-uppercase tw-tracking-[0.16em] tw-text-[#6EF2A3]">
                  Case study
                </span>

                <span
                  className="tw-text-[10px] tw-font-bold tw-tracking-[0.01em] tw-text-white/90 md:tw-text-[15px]"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Why Booking.com chose Weaviate
                </span>

                <img
                  src="/img/site/2026/weaviate-arrow-2026.svg"
                  alt=""
                  aria-hidden="true"
                  width="16"
                  height="16"
                  className="tw-h-4 tw-w-4 tw-shrink-0"
                />
              </Link>

              <h1
                className="tw-mx-auto tw-mt-7 tw-max-w-[860px] tw-text-[2.5rem] tw-font-semibold tw-leading-[0.98] md:tw-text-[3.9rem] lg:tw-text-[4.25rem]"
                style={{
                  color: "#F5F7FA",
                  fontFamily: '"Fields Display", "Times New Roman", serif',
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                }}
              >
                Design, build and ship complete AI experiences
              </h1>

              <p
                className="tw-mx-auto tw-mt-5 tw-max-w-[720px] tw-text-[17px] tw-leading-8 md:tw-text-[19px]"
                style={{
                  color: "rgba(255,255,255,0.88)",
                  fontFamily: "Inter, sans-serif",
                  textShadow: "0 2px 12px rgba(0,0,0,0.55)",
                }}
              >
                Store your data and its vectors in one place. Search, RAG, and
                agents, without a separate database.
              </p>

              <div className="tw-mt-9 tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-3 sm:tw-flex-row sm:tw-flex-wrap sm:tw-gap-4">
                <a
                  href="/go/console"
                  className="tw-inline-flex tw-w-full tw-max-w-[300px] tw-items-center tw-justify-center tw-rounded-[10px] tw-bg-[#F1F5F9] tw-px-6 tw-py-3.5 tw-text-[14px] tw-font-semibold tw-text-slate-900 tw-no-underline tw-transition-all tw-duration-200 hover:tw--translate-y-0.5 hover:tw-bg-white hover:tw-text-slate-900 hover:tw-no-underline sm:tw-min-w-[224px] sm:tw-px-8 sm:tw-py-4 sm:tw-text-[16px]"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Start building
                </a>

                <a
                  href="https://docs.weaviate.io/weaviate"
                  className="tw-inline-flex tw-w-full tw-max-w-[300px] tw-items-center tw-justify-center tw-rounded-[10px] tw-border tw-border-white/15 tw-bg-[rgba(10,12,18,0.78)] tw-px-6 tw-py-3.5 tw-text-[14px] tw-font-semibold tw-text-white tw-no-underline tw-transition-all tw-duration-200 hover:tw--translate-y-0.5 hover:tw-border-white/40  hover:tw-text-white hover:tw-no-underline sm:tw-min-w-[224px] sm:tw-px-8 sm:tw-py-4 sm:tw-text-[16px]"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Documentation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
