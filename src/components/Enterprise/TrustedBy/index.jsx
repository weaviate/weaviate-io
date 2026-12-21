import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";

const logos = [
  { file: "bunq-logo.svg", name: "bunq" },
  { file: "cisco.svg", name: "Cisco" },
  { file: "stackoverflow-logo.svg", name: "Stack Overflow" },
  { file: "gsk.svg", name: "GSK" },
  { file: "redhat.svg", name: "Red Hat" },
  { file: "factset.svg", name: "FactSet" },
  { file: "build-ltk-logo.svg", name: "LTK" },
  { file: "stack.svg", name: "StackAI" },
];

const loopedLogos = [...logos, ...logos];

function LogoCard({ logo, mobile = false }) {
  return (
    <div
      className={`tw-flex tw-shrink-0 tw-items-center tw-justify-center tw-border tw-border-white/10 tw-bg-[#151515] tw-transition-colors tw-duration-300 hover:tw-border-white/20 hover:tw-bg-[#191919] ${
        mobile
          ? "tw-h-14 tw-w-[140px] tw-rounded-[12px] tw-px-4"
          : "tw-h-16 tw-w-[180px] tw-rounded-[14px] tw-px-5"
      }`}
    >
      <img
        src={useBaseUrl(`/img/site/HP-logos/${logo.file}`)}
        alt={logo.name}
        className={`tw-w-auto tw-max-w-full tw-object-contain tw-opacity-90 ${
          mobile ? "tw-max-h-6" : "tw-max-h-7"
        }`}
        loading="lazy"
      />
    </div>
  );
}

export default function TrustedBy({ compare = false }) {
  return (
    <section className="tw-bg-[#111111] tw-pb-10 tw-pt-2 md:tw-pb-12 md:tw-pt-2" style={compare ? { padding: "var(--compare-section-padding) 0" } : undefined}>
      <div className="tw-mx-auto tw-max-w-7xl tw-px-6">
        {/* mobile / tablet marquee */}
        <div className={`tw-relative tw-overflow-hidden lg:tw-hidden ${compare ? "" : "tw-mt-6"}`}>
          <div className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-left-0 tw-top-0 tw-z-10 tw-w-10 tw-bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0)_100%)]" />
          <div className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-right-0 tw-top-0 tw-z-10 tw-w-10 tw-bg-[linear-gradient(270deg,#111111_0%,rgba(17,17,17,0)_100%)]" />

          <div className="trusted-logos-track-mobile tw-flex tw-w-max tw-gap-3">
            {loopedLogos.map((logo, index) => (
              <LogoCard
                key={`mobile-${logo.file}-${index}`}
                logo={logo}
                mobile
              />
            ))}
          </div>
        </div>

        {/* desktop marquee */}
        <div className={`tw-relative tw-hidden tw-overflow-hidden lg:tw-block ${compare ? "" : "tw-mt-6"}`}>
          <div className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-left-0 tw-top-0 tw-z-10 tw-w-24 tw-bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0)_100%)]" />
          <div className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-right-0 tw-top-0 tw-z-10 tw-w-24 tw-bg-[linear-gradient(270deg,#111111_0%,rgba(17,17,17,0)_100%)]" />

          <div className="trusted-logos-track tw-flex tw-w-max tw-gap-4">
            {loopedLogos.map((logo, index) => (
              <LogoCard key={`${logo.file}-${index}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
