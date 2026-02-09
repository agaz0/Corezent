"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { SiteConfig } from "@/lib/types";

export function Header({ config }: { config: SiteConfig }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cm-border/60 bg-cm-bg/80 backdrop-blur">
      <div className="cm-container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="font-display text-xl font-semibold">
          {config.name}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {config.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-cm-muted transition hover:text-cm-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={config.hero.primaryCta.href}
            className="rounded-full bg-cm-accent px-5 py-2 text-sm font-medium text-white shadow-glow transition hover:brightness-110"
          >
            {config.hero.primaryCta.label}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-cm-border bg-cm-bg md:hidden">
          <div className="cm-container flex flex-col gap-4 py-4">
            {config.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-cm-muted transition hover:text-cm-fg"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile CTA */}
            <div className="pt-2">
              <Link
                href={config.hero.primaryCta.href}
                className="inline-flex rounded-full bg-cm-accent px-5 py-2 text-sm font-medium text-white shadow-glow"
              >
                {config.hero.primaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
