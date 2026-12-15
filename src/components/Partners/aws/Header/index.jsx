import React from "react";
import Hero from "/src/components/ProductPageTemplate/Hero";

export default function PartnersHeader() {
  return (
    <Hero
      title="Weaviate"
      subtitle="on AWS"
      description="Powerful AI database. Simple, secure deployment on AWS."
      mediaPanel={false}
      primaryCta={{
        label: "Buy with AWS",
        to: "https://aws.amazon.com/marketplace/procurement?productId=prod-nyc7w7skxyu5q&sellerId=seller-jxgfug62rvpxs&isBuyWithAWS=true&sourceURL=https%3A%2F%2Fweaviate.io%2F",
      }}
      secondaryCta={{
        label: "Read the Docs",
        to: "https://docs.weaviate.io/weaviate/model-providers/aws",
      }}
      media={
        <img
          src="/img/site/aws_header.svg"
          alt="Weaviate on AWS"
          className="tw-mx-auto tw-block tw-h-auto tw-w-full tw-max-w-[420px] tw-object-contain tw-sepia lg:tw-ml-auto lg:tw-mr-0 lg:tw-max-w-[460px]"
        />
      }
    />
  );
}
