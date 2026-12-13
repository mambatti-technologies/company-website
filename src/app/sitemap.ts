import type { MetadataRoute } from "next";

const BASE_URL = "https://www.your-domain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, priority: 1, changeFrequency: "monthly" },
    { url: `${BASE_URL}/about`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/services`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${BASE_URL}/industries`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/products`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/contact`, priority: 0.7, changeFrequency: "monthly" },
  ];
}
