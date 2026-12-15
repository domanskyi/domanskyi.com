import { baseUrl, siteName, siteDescription, sameAs } from "app/lib/constants";
import { getBlogPosts } from "app/lib/utils/mdx";

export const dynamic = "force-static";

// llms.txt: a concise, markdown map of the site for LLM-based search and agents.
export async function GET() {
  const posts = getBlogPosts();

  const body = `# ${siteName}

> ${siteDescription}

Valentyn Domanskyi is a software engineer based in Krakow, Poland. This is the personal website and blog of Valentyn Domanskyi. Posts are written in English and Ukrainian.

## Pages

- [Home](${baseUrl}/): about, contacts and links to articles
- [Blog](${baseUrl}/blog): all blog posts
- [Links](${baseUrl}/links): all profiles and ways to reach Valentyn Domanskyi
- [Bookmarks](${baseUrl}/bookmarks): interesting articles and resources
- [RSS feed](${baseUrl}/rss): subscribe to new posts
- [Full content for LLMs](${baseUrl}/llms-full.txt): every post as plain markdown

## Blog posts

${posts
  .map(
    (post) =>
      `- [${post.metadata.title}](${baseUrl}/blog/${post.slug}) (${post.metadata.publishedAt}, ${post.metadata.language === "ua" ? "Ukrainian" : "English"}): ${post.metadata.description || ""}`,
  )
  .join("\n")}

## Contact and profiles

- Email: mail@valentyndomanskyi.com
${sameAs.map((url) => `- ${url}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
