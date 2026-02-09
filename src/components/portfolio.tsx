"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project, SiteConfig } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";

export function Portfolio({
  projects,
  config
}: {
  projects: Project[];
  config: SiteConfig;
}) {
  const [active, setActive] = useState(config.sections.portfolio.filterAllLabel);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((project) => project.category));
    return [config.sections.portfolio.filterAllLabel, ...Array.from(unique)];
  }, [projects, config.sections.portfolio.filterAllLabel]);

  const filtered = useMemo(() => {
    if (active === config.sections.portfolio.filterAllLabel) return projects;
    return projects.filter((project) => project.category === active);
  }, [active, projects, config.sections.portfolio.filterAllLabel]);

  return (
    <MotionSection className="cm-container py-20" id="portfolio">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
              {config.sections.labels.portfolio}
            </p>
            <h2 className="section-title">{config.sections.portfolio.title}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active === category
                    ? "border-cm-accent bg-cm-accent text-white"
                    : "border-cm-border text-cm-muted hover:border-cm-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <div key={project.slug} className="glass-card p-6">
              <div className="text-xs uppercase tracking-[0.3em] text-cm-muted">
                {project.category}
              </div>
              <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-cm-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-cm-border px-3 py-1 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-6 inline-flex text-sm font-semibold text-cm-accent"
              >
                {config.sections.portfolio.ctaLabel} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
