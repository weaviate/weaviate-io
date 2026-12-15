import React from "react";

export default function Integration() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mb-10 tw-max-w-4xl">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            Weaviate and AWS integration
          </h2>
          <p className="tw-mb-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            Whether you are a traditional enterprise with an on-prem data
            footprint or a digital native, Weaviate can meet you where you are
            on your journey to the cloud. Enterprises can migrate data to AWS
            with Weaviate and power real-time analytics and apps on a unified
            data platform. This supports everything from fraud detection,
            predictive maintenance, to customer retention. We accelerate your
            journey to the cloud with a complete data in motion platform,
            powered by Apache Kafka.
          </p>
        </div>
        <img
          src="/img/site/weaviate-aws-1-dark.svg"
          alt="Weaviate and AWS integration diagram"
          className="tw-block tw-h-auto tw-w-full tw-rounded-[2rem] tw-border tw-border-white/10 "
        />
      </div>
    </section>
  );
}
