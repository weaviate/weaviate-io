import React from "react";
import PartnerResources from "/src/components/Partners/PartnerResources";

export default function Resources() {
  return (
    <PartnerResources
      title="More Resources"
      subtitle="Learn and explore the latest from Weaviate across the web."
      resources={[
        {
          to: "https://aws.amazon.com/blogs/machine-learning/build-enterprise-ready-generative-ai-solutions-with-cohere-foundation-models-in-amazon-bedrock-and-weaviate-vector-database-on-aws-marketplace/",
          image: "/img/site/weaviate-bedrock.jpg",
          imageClassName: "tw-object-left",
          category: "Success story",
          description:
            "Build enterprise-ready generative AI solutions with Cohere + Amazon Bedrock and Weaviate",
        },
        {
          to: "https://www.youtube.com/watch?v=uHFM4sVHNxk",
          image: "/img/site/resource-image-02.png",
          category: "Podcast",
          description:
            "Connor Shorten, Farshad Farahbakhshian and Etienne Dilocker on Weaviate and AWS",
        },
        {
          to: "https://innovativesol.com/success-stories/preverity/",
          image: "/img/site/resource-image-04.jpeg",
          category: "Success Story",
          description:
            "Preverity looked to evolve their risk management and patient safety products with AI.",
        },
      ]}
    />
  );
}
