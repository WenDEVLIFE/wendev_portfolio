import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://wendev.life/", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 1 },
    { url: "https://wendev.life/about", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://wendev.life/work", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://wendev.life/contact", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://wendev.life/privacy-policy", lastModified: "2026-12-05", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://wendev.life/terms", lastModified: "2026-12-05", changeFrequency: "yearly", priority: 0.3 },
  ];
}
