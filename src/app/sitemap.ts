import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/server-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);

  return [
    {
      url: `${base}/`,
      lastModified: new Date().toISOString()
    },
    {
      url: `${base}/blog`,
      lastModified: new Date().toISOString()
    },
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.publishedAt
    })),
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: new Date().toISOString()
    }))
  ];
}
