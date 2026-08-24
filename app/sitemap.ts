import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    const staticPaths = ["", "/projeler", "/blog", "/cv"];
    for (const path of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
      });
    }

    for (const project of projects) {
      entries.push({
        url: `${siteUrl}/${locale}/projeler/${project.slug}`,
        lastModified: new Date(),
      });
    }

    for (const post of getAllPosts(locale)) {
      entries.push({
        url: `${siteUrl}/${locale}/blog/${post.slug}`,
        lastModified: post.date,
      });
    }
  }

  return entries;
}
