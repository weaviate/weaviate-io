import React from "react";
import BenefitCards from "/src/components/ProductPageTemplate/BenefitCards";

export default function EnterpriseSupport() {
  return (
    <BenefitCards
      heading="End-to-end vector search and generative AI apps, faster"
      intro="Weaviate is an open source database that's purpose-built for AI. Tight integrations with AWS infrastructure and services like SageMaker and Bedrock help developers build and deploy production-ready generative AI applications with less hassle."
      cardGridClassName="md:tw-grid-cols-2 lg:tw-grid-cols-3"
      cards={[
        {
          title: "AI architecture",
          description:
            "Sub-second semantic search performance and ability to scale to handle billions of vectors and millions of tenants.",
          icon: "/img/site/aws-feature-1.svg",
          iconClassName: "tw-invert",
          iconPanel: true,
        },
        {
          title: "Modular integration framework",
          description:
            "Natively integrate with AWS SageMaker, AWS Bedrock, and model providers like Cohere, OpenAI, Hugging Face, and more. Or, use custom models.",
          icon: "/img/site/aws-feature-2.svg",
          iconClassName: "tw-invert",
          iconPanel: true,
        },
        {
          title: "Secure deployment on AWS",
          description:
            "Weaviate is available in AWS marketplace and allows one-click container based scalable deployment inside the customers tenant.",
          icon: "/img/site/aws-feature-3.svg",
          iconClassName: "tw-invert",
          iconPanel: true,
        },
      ]}
    />
  );
}
