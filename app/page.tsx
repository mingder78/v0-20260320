"use client";

import { Demo } from "@/components/demo";
import Search from "@/components/search";

export default function Page() {
  return (
    <>
      <Search
        applicationId="R0EIPRLGZA"
        apiKey="008effb97419d822660d8f8325d12eb8"
        indexName="algolia_movie_sample_dataset"
        attributes={{
          primaryText: "original_title", // the attribute to display in the hits list
          secondaryText: "overview", // the secondary attribute to display in the hits list
          tertiaryText: "url", // the tertiary attribute to display in the hits list
          url: "", // the URL of the hit
          image: "poster_path", // the image URL of the hit
        }}
      />
      <p>algolia search demo</p>
      <Demo />
    </>
  );
}
