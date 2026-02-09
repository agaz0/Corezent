import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getSiteConfig } from "@/lib/server-data";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  const config = await getSiteConfig();
  if (!project) {
    return {
      title: config.seo.title,
      description: config.seo.description
    };
  }

  return {
    title: project.title,
    description: project.summary
  };
}

export default async function ProjectDetail({
  params
}: {
  params: { slug: string };
}) {
  const [project, config] = await Promise.all([
    getProjectBySlug(params.slug),
    getSiteConfig()
  ]);

  if (!project) {
    notFound();
  }

  return (
    <section className="cm-container py-24">
      <div className="mx-auto grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.2em] text-cm-muted">
            {project.category}
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg text-cm-muted">{project.summary}</p>
          <div className="prose prose-slate max-w-none dark:prose-invert">
            {project.description.split("\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="font-display text-2xl font-semibold">
            {config.sections.portfolio.detailImpactLabel}
          </h2>
          <p className="mt-4 text-cm-muted">{project.impact}</p>
          <div className="mt-6 space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-cm-muted">
              {config.sections.portfolio.detailStackLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-cm-border px-3 py-1 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
