import "server-only";

import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { TocEntry } from "remark-mdx-toc";

export interface BlogMetadata {
  title: string;
  date: string;
  tags: string[];
  author: string;
  excerpt: string;
  darkImage: string;
  lightImage: string;
  published: boolean;
  description?: string;
  favicon?: string;
}

export interface BlogPostSummary extends BlogMetadata {
  slug: string;
}

export interface BlogMdxModule {
  default: ComponentType;
  metadata: BlogMetadata;
  toc: TocEntry[];
}

export const blogDateShortFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  year: "numeric",
  month: "short",
  day: "numeric",
});

export const blogDateLongFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const BLOGS_DIRECTORY = path.join(process.cwd(), "content/blogs");
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function discoverBlogSlugs(): string[] {
  if (!fs.existsSync(BLOGS_DIRECTORY)) {
    console.warn(`Blog posts directory not found: ${BLOGS_DIRECTORY}`);
    return [];
  }

  return fs
    .readdirSync(BLOGS_DIRECTORY)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

const blogSlugs = discoverBlogSlugs();

function isBlogMetadata(value: unknown): value is BlogMetadata {
  if (typeof value !== "object" || value === null) return false;

  const metadata = value as Record<string, unknown>;
  return (
    typeof metadata.title === "string" &&
    typeof metadata.date === "string" &&
    Array.isArray(metadata.tags) &&
    metadata.tags.every((tag) => typeof tag === "string") &&
    typeof metadata.author === "string" &&
    typeof metadata.excerpt === "string" &&
    typeof metadata.darkImage === "string" &&
    typeof metadata.lightImage === "string" &&
    typeof metadata.published === "boolean" &&
    (metadata.description === undefined ||
      typeof metadata.description === "string") &&
    (metadata.favicon === undefined || typeof metadata.favicon === "string")
  );
}

export async function loadBlogPost(
  slug: string,
): Promise<BlogMdxModule | null> {
  if (!VALID_SLUG.test(slug) || !blogSlugs.includes(slug)) return null;

  try {
    // The slug selects a local MDX module at runtime after allow-list validation.
    const module: unknown = await import(`@/content/blogs/${slug}.mdx`);
    if (typeof module !== "object" || module === null) return null;

    const candidate = module as Record<string, unknown>;
    if (
      typeof candidate.default !== "function" ||
      !isBlogMetadata(candidate.metadata) ||
      candidate.metadata.published !== true ||
      !Array.isArray(candidate.toc)
    ) {
      return null;
    }

    return candidate as unknown as BlogMdxModule;
  } catch (error) {
    console.error(`Failed to load blog post ${slug}:`, error);
    return null;
  }
}

export async function getAllPublishedBlogPosts(): Promise<BlogPostSummary[]> {
  const posts = await Promise.all(
    blogSlugs.map(async (slug) => {
      const post = await loadBlogPost(slug);
      return post ? { slug, ...post.metadata } : null;
    }),
  );

  return posts
    .filter((post): post is BlogPostSummary => post !== null)
    .sort(
      (left, right) =>
        new Date(right.date).getTime() - new Date(left.date).getTime(),
    );
}
