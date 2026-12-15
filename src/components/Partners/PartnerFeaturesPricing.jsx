import React from "react";
import Link from "@docusaurus/Link";

export default function PartnerFeaturesPricing({ contact, description }) {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-rounded-[1.875rem] tw-bg-[#1a1a1a] tw-p-8 md:tw-p-12 lg:tw-p-16">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            Features and Pricing
          </h2>
          <p className="tw-mb-0 tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            {description}
          </p>
          <div className="tw-mt-8 tw-flex tw-flex-wrap tw-gap-4">
            <Link
              to={`mailto:${contact}`}
              className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-bg-[linear-gradient(48deg,_#00FE6B_13.81%,_#00B7E2_92.18%)] tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-[#111111] tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-bg-white hover:tw-no-underline"
            >
              Learn More
            </Link>
            <Link
              to="/pricing"
              className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-white/40 tw-bg-transparent tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-white tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-border-white hover:tw-bg-white/10 hover:tw-no-underline"
            >
              Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
