import Link from "@docusaurus/Link";
import React from "react";

import styles from "./styles.module.scss";

const partners = [
  { className: styles.innovativePartners, name: "Innovative Solutions" },
  { className: styles.smartCatPartners, name: "SmartCat" },
  { className: styles.ml6Partners, name: "ML6" },
  { className: styles.nttDataPartners, name: "NTT Data" },
  { className: styles.bigDataPartners, name: "Big Data" },
];

export default function SystemIntegrators() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mb-8 tw-max-w-4xl">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            System Integrators
          </h2>
          <p className="tw-mb-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            Managed service providers and consultancies leverage Weaviate to
            build, manage, and scale AI applications for their customers.
          </p>
        </div>
        <div className="tw-grid tw-grid-cols-1 tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-5">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="tw-flex tw-min-h-[150px] tw-items-center tw-justify-center tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6"
            >
              <Link
                to=""
                className="tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center"
              >
                <span className={partner.className} aria-label={partner.name} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
