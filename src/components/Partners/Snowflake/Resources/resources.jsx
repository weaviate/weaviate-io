import React from "react";
import PartnerResources from "/src/components/Partners/PartnerResources";

export default function Resources() {
  return (
    <PartnerResources
      title="More Resources"
      subtitle="Learn and explore the latest from Weaviate across the web."
      resources={[
        {
          to: "https://medium.com/snowflake/running-weaviate-vector-db-in-snowflake-using-snowpark-container-services-490b1c391795",
          image: "/img/site/snowflake-blog-resource-01.svg",
          imageClassName: "tw-object-contain tw-p-8",
          category: "Blog",
          description:
            "Running Weaviate Vector DB in Snowflake using Snowpark Container Services",
        },
        {
          to: "https://www.snowflake.com/blog/fast-easy-secure-llm-app-development-snowflake-cortex/",
          image: "/img/site/snowflake-blog-resource-2.png",
          category: "Blog",
          description:
            "Fast, Easy and Secure LLM App Development With Snowflake Cortex",
        },
        {
          to: "https://github.com/Snowflake-Labs/sfguide-getting-started-weaviate-on-spcs",
          image: "/img/site/snowflake-blog-resource-3.png",
          imageFrameClassName: "tw-bg-white",
          category: "Guide",
          description: "Guide: Weaviate on SPCS",
        },
      ]}
    />
  );
}
