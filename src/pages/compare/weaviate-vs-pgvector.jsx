import React from "react";
import ComparisonPage from "/src/components/ComparePages";
import page from "/src/components/ComparePages/pgvector";

export default function WeaviateVsPgvectorPage() {
  return <ComparisonPage page={page} />;
}
