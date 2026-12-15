import { baseUrl, siteName, siteDescription, toLangTag } from "app/lib/constants";
import { getBlogPosts } from "app/lib/utils/mdx";
import { escapeXml } from "app/lib/utils/misc";

export const dynamic = "force-static";

export async function GET() {
  // getBlogPosts() is already sorted newest first and excludes drafts.
  const posts = getBlogPosts();

  const itemsXml = posts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}`;
      const categories = (post.metadata.tags || [])
        .map((tag) => `<category>${escapeXml(tag)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(post.metadata.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(post.metadata.description || "")}</description>
      <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
      <dc:language>${toLangTag(post.metadata.language)}</dc:language>
      ${categories}
    </item>`;
    })
    .join("\n");

  const lastBuildDate = posts[0]
    ? new Date(posts[0].metadata.publishedAt).toUTCString()
    : new Date().toUTCString();

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <link>${baseUrl}</link>
    <description>${escapeXml(siteDescription)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
