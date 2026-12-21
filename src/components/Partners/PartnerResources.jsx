import React from "react";
import Link from "@docusaurus/Link";

export default function PartnerResources({
  title = "More Resources",
  subtitle,
  resources,
}) {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mb-8">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            {title}
          </h2>
          {subtitle !== undefined && (
            <p className="tw-mb-0 tw-mt-4 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
              {subtitle}
            </p>
          )}
        </div>
        <div className="tw-grid tw-grid-cols-1 tw-gap-6 md:tw-grid-cols-3">
          {resources.map((resource) => (
            <Link
              key={resource.to}
              to={resource.to}
              className="tw-flex tw-h-full tw-flex-col tw-overflow-hidden tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-no-underline tw-transition hover:tw-border-white/20 hover:tw-no-underline"
            >
              <div
                className={`tw-flex tw-h-[190px] tw-shrink-0 tw-items-center tw-justify-center tw-overflow-hidden tw-bg-[#232323] ${
                  resource.imageFrameClassName ?? ""
                }`}
              >
                <img
                  src={resource.image}
                  alt=""
                  aria-hidden="true"
                  className={`tw-h-full tw-w-full tw-object-cover ${
                    resource.imageClassName ?? ""
                  }`}
                />
              </div>
              <div className="tw-flex tw-flex-1 tw-flex-col tw-p-6">
                <h3 className="tw-m-0 tw-mb-3 tw-font-['Plus_Jakarta_Sans'] tw-text-base tw-font-semibold tw-uppercase tw-text-[#43E2C5]">
                  {resource.category}
                </h3>
                <p className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-[1.375rem] tw-font-semibold tw-leading-[140%] tw-tracking-[-0.03em] tw-text-[#DDEBF2]">
                  {resource.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
