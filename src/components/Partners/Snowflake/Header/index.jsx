import React from "react";
import Hero from "/src/components/ProductPageTemplate/Hero";

export default function PartnersHeader() {
  return (
    <Hero
      title="Weaviate"
      subtitle="+ Snowflake"
      description="Leverage generative AI capabilities within the boundaries of your Snowflake data environment."
      mediaPanel={false}
      primaryCta={{
        label: "Get started with Snowpark Container Services",
        to: "https://github.com/Snowflake-Labs/sfguide-getting-started-weaviate-on-spcs",
      }}
      secondaryCta={{
        label: "Read the Docs",
        to: "https://docs.weaviate.io/integrations/data-platforms/snowflake",
      }}
      media={
        <img
          src="/img/site/snowflake-header-graphic.svg"
          alt="Weaviate and Snowflake"
          className="tw-mx-auto tw-block tw-h-auto tw-w-full tw-max-w-[420px] tw-object-contain tw-sepia lg:tw-ml-auto lg:tw-mr-0 lg:tw-max-w-[460px]"
        />
      }
    />
  );
}
