import Link from "@docusaurus/Link";
import React from "react";

const partners = [
  {
    href: "/partners/aws",
    logo: "/img/site/pricing-aws-icon.svg",
    name: "AWS",
  },
  {
    href: "/partners/gcp",
    logo: "/img/site/google-cloud-icon-notext.svg",
    name: "Google Cloud",
  },
  {
    href: "",
    logo: "/img/site/azure-logo-partners.svg",
    name: "Azure",
  },
  {
    href: "",
    logo: "/img/site/databricks-logo-partners.svg",
    name: "Databricks",
    className: "tw-invert",
  },
  {
    href: "/partners/snowflake",
    logo: "/img/site/snowflake-logo-partners.svg",
    name: "Snowflake",
  },
];

export default function StrategicPartners() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mb-8 tw-max-w-4xl">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            Platform Partners
          </h2>
          <p className="tw-mb-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            An industry-leading group of technology providers integrate with
            Weaviate's powerful AI capabilities to provide enhanced value to
            their customers.
          </p>
        </div>
        <div className="tw-grid tw-grid-cols-1 tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-5">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="tw-flex tw-min-h-[150px] tw-items-center tw-justify-center tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6"
            >
              <Link
                to={partner.href}
                className="tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`tw-max-h-[70px] tw-w-[60%] tw-object-contain ${
                    partner.className ?? ""
                  }`}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
