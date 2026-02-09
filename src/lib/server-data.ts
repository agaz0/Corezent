import { fetchFromApi } from "@/lib/server-fetch";
import type { Post, Project, Service, SiteConfig, Stat, TechItem } from "@/lib/types";

export async function getSiteConfig(): Promise<SiteConfig> {
  return fetchFromApi<SiteConfig>("/api/config", 120);
}

export async function getServices(): Promise<Service[]> {
  return fetchFromApi<Service[]>("/api/services", 120);
}

export async function getTechStack(): Promise<TechItem[]> {
  return fetchFromApi<TechItem[]>("/api/tech", 120);
}

export async function getProjects(): Promise<Project[]> {
  return fetchFromApi<Project[]>("/api/projects", 120);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return fetchFromApi<Project | null>(`/api/projects?slug=${slug}`, 60);
}

export async function getPosts(): Promise<Post[]> {
  return fetchFromApi<Post[]>("/api/posts", 120);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return fetchFromApi<Post | null>(`/api/posts?slug=${slug}`, 60);
}

export async function getStats(): Promise<Stat[]> {
  return fetchFromApi<Stat[]>("/api/stats", 120);
}
