import type { MetadataRoute } from "next";
import { source } from "@/lib/source";
import { site } from "@/lib/site";
import { FEATURES } from "@/lib/features";
import { COMPETITORS } from "@/lib/compare";
import { articlesNewestFirst } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const articleList = articlesNewestFirst();
  const marketing: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...FEATURES.map((f) => ({
      url: `${site.url}/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${site.url}/compare`, changeFrequency: "monthly", priority: 0.8 },
    ...COMPETITORS.map((c) => ({
      url: `${site.url}/compare/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // The articles index joins the sitemap with its first article.
    ...(articleList.length
      ? [{ url: `${site.url}/articles`, changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...articleList.map((a) => ({
      url: `${site.url}${a.url}`,
      lastModified: a.data.checked ?? a.data.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${site.url}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/accessibility`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const docs: MetadataRoute.Sitemap = source.getPages().map((page) => ({
    url: `${site.url}${page.url}`,
    // Last commit to the page's file (source.config.ts); left out when unknown.
    ...(page.data.lastModified ? { lastModified: page.data.lastModified } : {}),
    changeFrequency: "monthly" as const,
    priority: page.url === site.docsPath ? 0.8 : 0.6,
  }));

  return [...marketing, ...docs];
}
