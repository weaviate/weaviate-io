import Link from "@docusaurus/Link";
import React from "react";
import logosData from "./logos.json";
import styles from "./styles.module.scss";

export default function TechnologyPartners() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <h2 className="tw-mb-8 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-mb-10 md:tw-text-5xl">
          Technology Partners
        </h2>
        <div className="tw-grid tw-grid-cols-1 tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-4">
          {logosData.logos.map((logo) => (
            <div
              className="tw-flex tw-min-h-[150px] tw-items-center tw-justify-center tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6"
              key={logo.companyName}
            >
              <Link
                to={logo.link}
                className="tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center"
              >
                <span
                  className={styles[logo.cssClass]}
                  aria-label={logo.companyName}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
