import type { SiteConfig } from "@/lib/types";

export function StructuredData({ config }: { config: SiteConfig }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.name,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    description: config.seo.description,
    sameAs: config.socials.map((social) => social.href)
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
