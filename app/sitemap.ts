import type { MetadataRoute } from "next";
import { getBlogPosts } from "./lib/utils/mdx";
import { baseUrl } from "./lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();
  const latest = posts[0]?.metadata.publishedAt;

  const blogs: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.metadata.publishedAt),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const routes: MetadataRoute.Sitemap = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/links", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/bookmarks", priority: 0.3, changeFrequency: "monthly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: latest ? new Date(latest) : undefined,
    changeFrequency,
    priority,
  }));

  return [...routes, ...blogs];
}
