import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { TechStack } from "@/components/tech-stack";
import { Portfolio } from "@/components/portfolio";
import { WhyChoose } from "@/components/why-choose";
import { Blog } from "@/components/blog";
import { Contact } from "@/components/contact";
import { StructuredData } from "@/components/structured-data";
import {
  getSiteConfig,
  getServices,
  getTechStack,
  getProjects,
  getPosts,
  getStats
} from "@/lib/server-data";

export default async function HomePage() {
  const [config, services, techStack, projects, posts, stats] =
    await Promise.all([
      getSiteConfig(),
      getServices(),
      getTechStack(),
      getProjects(),
      getPosts(),
      getStats()
    ]);

  return (
    <>
      <StructuredData config={config} />
      <Hero config={config} />
      <About config={config} stats={stats} />
      <Services services={services} config={config} />
      <TechStack tech={techStack} config={config} />
      <Portfolio projects={projects} config={config} />
      <WhyChoose config={config} stats={stats} />
      <Blog posts={posts} config={config} />
      <Contact config={config} />
    </>
  );
}
