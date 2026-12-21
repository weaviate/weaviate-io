import React from "react";
import BenefitCards from "/src/components/ProductPageTemplate/BenefitCards";

export default function EnterpriseSupport() {
  return (
    <BenefitCards
      heading="Build intuitive AI applications"
      intro="Weaviate is an open source AI database that's used to power modern AI use cases like semantic and multimodal search and retrieval augmented generation (RAG). Integration with Databricks’ platform helps enterprises leverage the power of GenAI while ensuring data privacy."
      cardGridClassName="md:tw-grid-cols-2 lg:tw-grid-cols-3"
      cards={[
        {
          title: "Embedding Models for Semantic Search",
          description:
            "Perform semantic and hybrid search operations without the need for additional preprocessing or data transformation steps.",
          icon: "/img/site/partners-embeddings-icon.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Generative AI Models for RAG",
          description:
            "Use Weaviate's efficient storage and fast retrieval capabilities with Databricks’ generative AI models to offer personalized and context-aware responses.",
          icon: "/img/site/partners-rag-icon.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Build end-to-end applications faster",
          description:
            "With these integrations, you can speed up your development process and focus on creating new AI-driven features.",
          icon: "/img/site/partners-build-icon.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
      ]}
    />
  );
}
