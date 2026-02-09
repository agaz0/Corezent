import type { TechItem, SiteConfig } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";

export function TechStack({
  tech,
  config
}: {
  tech: TechItem[];
  config: SiteConfig;
}) {
  return (
    <MotionSection className="cm-container py-20" id="stack">
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
            {config.sections.labels.technology}
          </p>
          <h2 className="section-title">{config.sections.technology.title}</h2>
          <p className="section-subtitle">
            {config.sections.technology.subtitle}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tech.map((item) => (
            <div
              key={item.name}
              className="group glass-card relative overflow-hidden p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{item.name}</h3>
                <span className="text-xs uppercase tracking-[0.2em] text-cm-muted">
                  {item.category}
                </span>
              </div>
              <p className="mt-3 text-sm text-cm-muted">{item.description}</p>
              <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-6 rounded-xl bg-cm-accent/10 px-3 py-2 text-xs text-cm-accent opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                {config.sections.technology.tooltip}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
