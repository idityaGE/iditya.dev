import { Feed } from "feed";
import { ProjectData } from "@/config/project.config";
import { siteConfig } from "@/config/site.config";
import { getAllPublishedBlogPosts } from "@/features/blog/posts";
import { getImageSrc } from "@/lib/utils";

function createBaseFeed(options: {
  title: string;
  description: string;
  path: string;
}) {
  const basePath = options.path ? `${options.path}/` : "";

  return new Feed({
    title: options.title,
    description: options.description,
    id: new URL(options.path, siteConfig.siteUrl).href,
    link: new URL(options.path, siteConfig.siteUrl).href,
    image: new URL("/apple-icon.png", siteConfig.siteUrl).href,
    favicon: new URL("/icon.svg", siteConfig.siteUrl).href,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${siteConfig.creator.name}`,
    feedLinks: {
      rss2: new URL(`/${basePath}rss.xml`, siteConfig.siteUrl).href,
      json: new URL(`/${basePath}rss.json`, siteConfig.siteUrl).href,
      atom: new URL(`/${basePath}atom.xml`, siteConfig.siteUrl).href,
    },
    author: {
      name: siteConfig.creator.name,
      email: siteConfig.creator.email,
      link: siteConfig.creator.url,
    },
  });
}

async function addBlogPostsToFeed(
  feed: Feed,
  options: { addCategoryPrefix?: boolean } = {},
) {
  const blogs = await getAllPublishedBlogPosts();

  for (const blog of blogs) {
    const path = getImageSrc(blog.lightImage);
    const image = path ? new URL(path, siteConfig.siteUrl).href : undefined;

    feed.addItem({
      title: options.addCategoryPrefix ? `[Blog] ${blog.title}` : blog.title,
      id: `${siteConfig.siteUrl}/blogs/${blog.slug}`,
      link: `${siteConfig.siteUrl}/blogs/${blog.slug}`,
      description: blog.excerpt,
      content: blog.excerpt,
      author: [
        {
          name: blog.author || siteConfig.creator.name,
          email: siteConfig.creator.email,
          link: siteConfig.creator.url,
        },
      ],
      date: new Date(blog.date),
      image,
      category: options.addCategoryPrefix ? [{ name: "Blog" }] : undefined,
    });
  }
}

function addProjectsToFeed(
  feed: Feed,
  options: { addCategoryPrefix?: boolean } = {},
) {
  for (const project of ProjectData) {
    const image = new URL(project.images[0], siteConfig.siteUrl).href;

    feed.addItem({
      title: options.addCategoryPrefix
        ? `[Project] ${project.title}`
        : project.title,
      id: `${siteConfig.siteUrl}/projects/${project.slug}`,
      link: `${siteConfig.siteUrl}/projects/${project.slug}`,
      description: project.description,
      content: project.description,
      author: [
        {
          name: siteConfig.creator.name,
          email: siteConfig.creator.email,
          link: siteConfig.creator.url,
        },
      ],
      date: new Date(project.publishedAt),
      image,
      category: options.addCategoryPrefix
        ? [
            { name: "Project" },
            ...project.techStack.map((tech) => ({ name: tech })),
          ]
        : project.techStack.map((tech) => ({ name: tech })),
    });
  }
}

export async function generateBlogsFeed() {
  const feed = createBaseFeed({
    title: `${siteConfig.name} Blogs`,
    description:
      "Hey! I am Adi (Aditya), and this is my personal blog where I share my learnings, experiences, and thoughts on different topics.",
    path: "blogs",
  });

  await addBlogPostsToFeed(feed);
  return feed;
}

export async function generateProjectsFeed() {
  const feed = createBaseFeed({
    title: `${siteConfig.name} Projects`,
    description:
      "Check out my latest projects. This feed includes personal projects, freelance work, and other development work I've done.",
    path: "projects",
  });

  addProjectsToFeed(feed);
  return feed;
}

export async function generateCombinedFeed() {
  const feed = createBaseFeed({
    title: siteConfig.name,
    description: siteConfig.description,
    path: "",
  });

  await addBlogPostsToFeed(feed, { addCategoryPrefix: true });
  addProjectsToFeed(feed, { addCategoryPrefix: true });
  return feed;
}

export function formatFeedResponse(
  feed: Feed,
  format: "rss" | "atom" | "json",
) {
  let content: string;
  let contentType: string;

  switch (format) {
    case "atom":
      content = feed.atom1();
      contentType = "application/atom+xml; charset=utf-8";
      break;
    case "json":
      content = feed.json1();
      contentType = "application/json; charset=utf-8";
      break;
    case "rss":
    default:
      content = feed.rss2();
      contentType = "application/rss+xml; charset=utf-8";
      break;
  }

  return new Response(content, {
    headers: {
      "Content-Type": contentType,
    },
  });
}
