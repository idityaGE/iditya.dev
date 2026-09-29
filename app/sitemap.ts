import type { MetadataRoute } from "next";
import { BASE_URL } from "@/config/personal.config";
import { ProjectData } from "@/config/project.config";
import { getAllPublishedBlogPosts } from "@/features/blog/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/projects`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/blogs`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/pow`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/pow/open-source`,
      changeFrequency: "daily",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/todo`,
      changeFrequency: "daily",
      priority: 0.3,
    },
  ];

  const blogs = await getAllPublishedBlogPosts();
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${BASE_URL}/blogs/${blog.slug}`,
    lastModified: new Date(blog.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const projectRoutes: MetadataRoute.Sitemap = ProjectData.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...projectRoutes];
}
