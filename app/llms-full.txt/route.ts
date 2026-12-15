import { baseUrl, siteName } from "app/lib/constants";
import { getBlogPosts } from "app/lib/utils/mdx";

export const dynamic = "force-static";

// Every published post as plain markdown, for LLM ingestion.
export async function GET() {
  const posts = getBlogPosts();

  const body = `# ${siteName} - full content

Source: ${baseUrl}

${posts
  .map(
    (post) => `---

# ${post.metadata.title}

URL: ${baseUrl}/blog/${post.slug}
Published: ${post.metadata.publishedAt}
Language: ${post.metadata.language === "ua" ? "Ukrainian" : "English"}
Tags: ${(post.metadata.tags || []).join(", ")}

${post.content}
`,
  )
  .join("\n")}`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
