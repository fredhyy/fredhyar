import type { MetadataRoute } from "next";
import { blogPosts, seoPages } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = seoPages.map((path) => ({
    url: `https://fredhy.ar${path}`,
    lastModified: new Date(),
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `https://fredhy.ar/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...staticPages, ...blogPages];
}
