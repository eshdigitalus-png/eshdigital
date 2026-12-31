import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://eshdigital.net",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: "https://eshdigital.net",
          ar: "https://eshdigital.net/ar",
        },
      },
    },
    {
      url: "https://eshdigital.net/ar",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: "https://eshdigital.net",
          ar: "https://eshdigital.net/ar",
        },
      },
    },
    {
      url: "https://eshdigital.net/privacy",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: "https://eshdigital.net/terms",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
