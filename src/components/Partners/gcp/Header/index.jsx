import React from "react";
import Hero from "/src/components/ProductPageTemplate/Hero";

export default function PartnersHeader() {
  return (
    <Hero
      title="Weaviate"
      subtitle="on Google Cloud"
      description="Powerful AI vector database. Simple, secure deployment on GCP."
      mediaPanel={false}
      primaryCta={{
        label: "Try on Google Cloud Marketplace",
        to: "https://console.cloud.google.com/marketplace/product/weaviate-gcp-mktplace/weaviate?hl=en&project=clean-pen-427907-c5&invt=AbnfrQ&utm_source=website&utm_medium=button&utm_campaign=GCPMarketplace",
      }}
      secondaryCta={{
        label: "Read the Docs",
        to: "https://docs.weaviate.io/weaviate/model-providers/google",
      }}
      media={
        <img
          src="/img/site/gcp_header.png"
          alt="Weaviate on Google Cloud"
          className="tw-mx-auto tw-block tw-h-auto tw-w-full tw-max-w-[420px] tw-object-contain tw-sepia lg:tw-ml-auto lg:tw-mr-0 lg:tw-max-w-[460px]"
        />
      }
    />
  );
}
