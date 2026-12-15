import { notFound } from "next/navigation";
import { getBlogPosts } from "app/lib/utils/mdx";
import { BlogPost } from "app/views/blogPost";
import type { Metadata } from "next";
import {
  baseUrl,
  ogImageUrl,
  siteName,
  toOgLocale,
  twitterHandle,
} from "app/lib/constants";

export async function generateStaticParams() {
  let posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    description,
    image,
    tags,
    language,
  } = post.metadata;
  let ogImage = image ? image : ogImageUrl(title);
  let url = `/blog/${post.slug}`;

  return {
    title,
    description,
    keywords: tags,
    authors: [{ name: siteName, url: baseUrl }],
    creator: siteName,
    publisher: siteName,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": [{ url: "/rss", title: siteName }] },
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      modifiedTime: publishedTime,
      authors: [siteName],
      tags,
      locale: toOgLocale(language),
      siteName,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogPost post={post} />;
}
