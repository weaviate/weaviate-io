import React from "react";
import PartnerResources from "/src/components/Partners/PartnerResources";

export default function Resources() {
  return (
    <PartnerResources
      title="More Resources"
      subtitle=""
      resources={[
        {
          to: "https://www.prnewswire.com/news-releases/build-with-google-gemini-using-weaviates-native-integration-302014138.html",
          image: "/img/site/resources-gcp-3.png",
          category: "Press Release",
          description: "Build with Google Gemini using Weaviate's native integration",
        },
        {
          to: "https://weaviate.io/blog/announcing-palm-modules",
          image: "/img/site/resources-gcp-1.svg",
          imageClassName: "tw-object-contain tw-p-8",
          category: "Blog post",
          description: "Try Google's newly announced PaLM API with Weaviate ",
        },
      ]}
    />
  );
}
