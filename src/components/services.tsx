import type { Service, SiteConfig } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";
import { ServiceIcon } from "@/components/service-icon";

export function Services({
  services,
  config
}: {
  services: Service[];
  config: SiteConfig;
}) {
  return (
    <MotionSection className="cm-container py-20" id="services">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
              {config.sections.labels.services}
            </p>
            <h2 className="section-title">{config.sections.services.title}</h2>
            <p className="section-subtitle">
              {config.sections.services.subtitle}
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.slug} className="glass-card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cm-accent/10 text-cm-accent">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-cm-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
