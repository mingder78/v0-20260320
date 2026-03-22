"use client";

import { Demo } from "@/components/demo";
import Search from "@/components/search";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex items-center justify-center">
          <h1>algolia_movie_sample_dataset search</h1>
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
        </div>
        <div className="flex items-center justify-center">
          <Demo />
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/images/kingkong.png"
            alt="King Kong search results showing movie listings from The Movie Database"
            width={800}
            height={600}
            priority
            className="h-auto w-full max-w-2xl rounded-lg shadow-lg"
          />
        </div>
      </div>
    </main>
  );
}
