import React from "react";
import Link from "@docusaurus/Link";

export default function PartnersHeader() {
  const handleTabClick = (tab) => {
    window.history.pushState(null, "", `#request-form?tab=${tab}`);

    document.getElementById("request-form").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.dispatchEvent(new Event("popstate"));
  };

  return (
    <header>
      <section className="tw-relative tw-overflow-hidden tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
        <div
          aria-hidden="true"
          className="tw-absolute tw-inset-0 tw-bg-[url('/img/site/bg-weaviate-hd-dark.jpg')] tw-bg-cover tw-bg-center tw-opacity-40"
        />
        <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-[#111111] tw-via-[#111111]/80 tw-to-[#111111]/30" />
        <div className="tw-relative tw-mx-auto tw-max-w-[1320px]">
          <div className="tw-max-w-3xl">
            <h1 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-[3rem] tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#EDF4FF]">
              Weaviate{" "}
              <span className="tw-bg-[linear-gradient(48deg,_#00FE6B_13.81%,_#00B7E2_92.18%)] tw-bg-clip-text tw-text-transparent">
                Partners
              </span>
            </h1>
            <p className="tw-mb-0 tw-mt-6 tw-max-w-2xl tw-font-['Inter'] tw-text-xl tw-leading-relaxed tw-text-[#b8c4d4] md:tw-text-2xl">
              Grow with Weaviate! We bring together cutting-edge AI technologies
              and service providers to deliver transformational solutions for
              organizations worldwide.
            </p>
            <div className="tw-mt-8 tw-flex tw-flex-wrap tw-gap-4">
              <Link
                className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-bg-[linear-gradient(48deg,_#00FE6B_13.81%,_#00B7E2_92.18%)] tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-[#111111] tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-bg-white hover:tw-no-underline"
                onClick={() => handleTabClick("partner")}
              >
                Become a Partner
              </Link>
              <a
                className="tw-inline-flex tw-min-h-[54px] tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-white/40 tw-bg-transparent tw-px-8 tw-font-['Inter'] tw-text-base tw-font-semibold tw-text-white tw-no-underline tw-transition hover:tw--translate-y-0.5 hover:tw-border-white hover:tw-bg-white/10 hover:tw-no-underline"
                href="#request-form?tab=deal"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.replace("#request-form?tab=deal");
                  handleTabClick("deal");
                }}
              >
                Register a Deal
              </a>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
