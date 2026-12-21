import React from "react";
import BenefitCards from "/src/components/ProductPageTemplate/BenefitCards";

export default function EnterpriseSupport() {
  return (
    <BenefitCards
      heading="Build intuitive AI applications with less risk"
      intro="Weaviate is an open source AI database that's used to power modern AI use cases like semantic and multimodal search and retrieval augmented generation (RAG). Integration with Snowflake’s platform helps enterprises leverage the power of GenAI while ensuring data privacy."
      cardGridClassName="md:tw-grid-cols-2 lg:tw-grid-cols-3"
      cards={[
        {
          title: "Run Weaviate in Snowpark Container Services (SPCS)",
          description:
            "Ensure all data operations, including embeddings and vector searches, remain within your secure environment.",
          icon: "/img/site/sf-icon-01.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Connect your data with LLMs safely",
          description:
            "Augment Large Language Models (LLMs) with your own data. Deliver reliable answers using built-in modules for Cohere, OpenAI, and more.",
          icon: "/img/site/sf-icon-02.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Build end-to-end applications faster",
          description:
            "Develop Python apps faster by integrating Weaviate and Streamlit. Create interactive interfaces using your data and ML models.",
          icon: "/img/site/sf-icon-03.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
      ]}
    />
  );
}
