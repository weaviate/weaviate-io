import React from "react";
import Hero from "/src/components/ProductPageTemplate/Hero";

export default function PartnersHeader() {
  return (
    <Hero
      title="Weaviate"
      subtitle="+ Databricks"
      description="Build sophisticated AI applications using the Spark Connector and Databricks’ Foundation Model APIs directly from Weaviate."
      mediaPanel={false}
      primaryCta={{
        label: "Get started",
        to: "https://github.com/weaviate/recipes/blob/main/integrations/data-platforms/databricks/databricks-spark-connector-demo.ipynb",
      }}
      secondaryCta={{
        label: "Read the Docs",
        to: "https://docs.weaviate.io/integrations/data-platforms/databricks",
      }}
      media={
        <img
          src="/img/site/weaviate-databricks.svg"
          alt="Weaviate and Databricks"
          className="tw-mx-auto tw-block tw-h-auto tw-w-full tw-max-w-[420px] tw-object-contain tw-sepia lg:tw-ml-auto lg:tw-mr-0 lg:tw-max-w-[460px]"
        />
      }
    />
  );
}
