import React from "react";

export default function Integration() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <h2 className="tw-mb-10 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
          Weaviate and Snowflake SPCS integration
        </h2>
        <img
          src="/img/site/sf-diagram-dark.svg"
          alt="Weaviate and Snowflake SPCS integration diagram"
          className="tw-block tw-h-auto tw-w-full tw-rounded-[2rem] tw-border tw-border-white/10 "
        />
      </div>
    </section>
  );
}
