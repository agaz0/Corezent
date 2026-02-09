import Link from "next/link";
import type { SiteConfig } from "@/lib/types";

export function Footer({ config }: { config: SiteConfig }) {
  return (
    <footer className="border-t border-cm-border bg-cm-bg">
      <div className="cm-container flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <p className="font-display text-lg font-semibold">{config.name}</p>
          <p className="text-sm text-cm-muted">{config.trustLine}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-cm-muted">
          {config.socials.map((social) => (
            <Link
              key={social.href}
              href={social.href}
              className="transition hover:text-cm-fg"
            >
              {social.label}
            </Link>
          ))}
        </div>
        <p className="text-sm text-cm-muted">
          © {new Date().getFullYear()} {config.name}. {config.footer.rights}
        </p>
      </div>
    </footer>
  );
}
