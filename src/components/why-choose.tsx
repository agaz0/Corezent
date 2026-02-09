import type { SiteConfig, Stat } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";
import { Counter } from "@/components/counter";

export function WhyChoose({
  config,
  stats
}: {
  config: SiteConfig;
  stats: Stat[];
}) {
  return (
    <MotionSection className="cm-container py-20" id="why">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
            {config.sections.labels.why}
          </p>
          <h2 className="section-title">{config.whyChoose.title}</h2>
          <p className="section-subtitle">{config.whyChoose.description}</p>
          <ul className="space-y-3 text-cm-muted">
            {config.whyChoose.points.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card grid gap-6 p-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <Counter value={stat.value} />
              <p className="text-sm text-cm-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
