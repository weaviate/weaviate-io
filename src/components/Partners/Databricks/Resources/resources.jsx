import React from "react";
import PartnerResources from "/src/components/Partners/PartnerResources";

export default function Resources() {
  return (
    <PartnerResources
      title="Resources"
      subtitle="Learn and explore the latest from Weaviate across the web."
      resources={[
        {
          to: "/blog/genai-apps-with-weaviate-and-databricks",
          image: "/img/site/insight_image_01.png",
          category: "Blog",
          description:
            "Build Scalable Gen AI Data Pipelines with Weaviate and Databricks",
        },
        {
          to: "https://docs.weaviate.io/weaviate/model-providers/databricks",
          image: "/img/site/insight_image_01.png",
          category: "Docs",
          description: "Weaviate Model Providers: Databricks",
        },
        {
          to: "https://docs.weaviate.io/integrations/data-platforms/databricks",
          image: "/img/site/insight_image_01.png",
          category: "Docs",
          description: "Weaviate Data Platform Integrations: Databricks",
        },
      ]}
    />
  );
}
