"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { SiteConfig } from "@/lib/types";
import { AnimatedHeadline } from "@/components/animated-headline";

export function Hero({ config }: { config: SiteConfig }) {
  return (
    <section className="relative overflow-hidden">
      {/* Background (no opacity hacks) */}
      <div className="absolute inset-0 -z-10 bg-hero-light dark:bg-hero-dark transition-colors duration-500" />

      {/* Content */}
      <div className="relative z-10 cm-container py-24 md:py-32">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <p className="text-sm uppercase tracking-[0.4em] text-cm-muted">
            {config.hero.badge}
          </p>

          {/* Headline */}
          <h1 className="font-display text-4xl font-semibold leading-tight text-cm-fg md:text-6xl">
            <AnimatedHeadline text={config.hero.headline} />
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-cm-muted"
          >
            {config.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href={config.hero.primaryCta.href}
              className="ripple-btn bg-cm-accent "
            >
              {config.hero.primaryCta.label}
              <span />
            </Link>

            <Link
              href={config.hero.secondaryCta.href}
              className="rounded-full border border-cm-border px-6 py-3 text-cm-fg transition hover:border-cm-accent"
            >
              {config.hero.secondaryCta.label}
            </Link>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap gap-6 text-sm text-cm-muted">
            {config.hero.highlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
