import { BlogPosts } from "app/components/blogPosts";
import { getBlogPosts } from "app/lib/utils/mdx";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

import type { Metadata } from "next";
import { baseUrl, ogImageUrl, siteName } from "app/lib/constants";

const description =
  "Short notes on web development, hiking, travel and everything else I found useful and insightful. Articles in English and Ukrainian.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": [{ url: "/rss", title: siteName }] },
  },
  openGraph: {
    title: `Blog | ${siteName}`,
    description,
    url: "/blog",
    type: "website",
    images: [{ url: ogImageUrl("Blog"), width: 1200, height: 630, alt: "Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${siteName}`,
    description,
    images: [ogImageUrl("Blog")],
  },
};

export default function Page() {
  const blogPosts = getBlogPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${baseUrl}/blog#blog`,
    url: `${baseUrl}/blog`,
    name: `Blog | ${siteName}`,
    description,
    author: { "@id": `${baseUrl}/#person` },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.metadata.title,
      url: `${baseUrl}/blog/${post.slug}`,
      datePublished: post.metadata.publishedAt,
      description: post.metadata.description,
    })),
  };

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex items-start justify-between">
        <h1 className="font-serif italic text-2xl font-semibold mb-2 tracking-tighter">Blog</h1>
        <Link
          className="flex items-center transition-all text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-100"
          rel="noopener noreferrer"
          target="_blank"
          href="/rss"
          aria-label="RSS feed (opens in a new tab)"
        >
          <p className="h-7">rss</p>
          <ArrowUpRightIcon size={20} weight="light" aria-hidden="true" />
        </Link>
      </div>
      <p className="mb-8 font-serif italic text-neutral-600 dark:text-neutral-400">
        short notes on everything I found useful and insightful
      </p>
      <BlogPosts
        posts={blogPosts.map((post) => ({
          url: `/blog/${post.slug}`,
          title: post.metadata.title,
          publishedAt: post.metadata.publishedAt,
          language: post.metadata.language || "en",
          external: false,
          tags: post.metadata.tags || [],
        }))}
      />
    </section>
  );
}
