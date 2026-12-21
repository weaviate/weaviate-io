import React from "react";
import BenefitCards from "/src/components/ProductPageTemplate/BenefitCards";

export default function EnterpriseSupport() {
  return (
    <BenefitCards
      heading="End-to-end vector search and generative AI apps, faster"
      intro="Weaviate is an open source database that's purpose-built for AI. Weaviate cloud service is natively built on Google Cloud and scales using Google Kubernetes Engine. Integrations with Google AI Workbench and Vertex AI, including the latest Foundation Models like Gemini Pro and Ultra LLMs, help developers build and deploy production-ready generative AI applications with less hassle."
      cardGridClassName="md:tw-grid-cols-2 lg:tw-grid-cols-3"
      cards={[
        {
          title: "AI architecture",
          description:
            "Sub-second semantic search performance and ability to scale to handle billions of vectors and millions of tenants.",
          icon: "/img/site/aws-feature-1.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Modular integration framework",
          description:
            "Natively integrate with Gemini Pro and Ultra, PaLM, Vertex AI, and model providers like Cohere, OpenAI, Hugging Face, and more. Or, use custom models.",
          icon: "/img/site/aws-feature-2.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
        {
          title: "Secure deployment on GCP",
          description:
            "Weaviate is available in the GCP marketplace and allows one-click container based scalable deployment inside the customers’ tenant.",
          icon: "/img/site/gcp-features.svg",
          iconClassName: "tw-sepia",
          iconPanel: true,
        },
      ]}
    />
  );
}
