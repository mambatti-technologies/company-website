import type { MetadataRoute } from "next";

const BASE_URL = "https://mambatti-technologies.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
