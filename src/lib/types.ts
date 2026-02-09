export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: string;
};

export type TechItem = {
  name: string;
  description: string;
  category: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  impact: string;
  techStack: string[];
  image: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
};

export type Stat = {
  label: string;
  value: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  nav: { label: string; href: string }[];
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
  };
  about: {
    title: string;
    description: string;
    highlights: string[];
  };
  whyChoose: {
    title: string;
    description: string;
    points: string[];
  };
  sections: {
    labels: {
      about: string;
      services: string;
      technology: string;
      portfolio: string;
      insights: string;
      contact: string;
      why: string;
    };
    services: {
      title: string;
      subtitle: string;
    };
    technology: {
      title: string;
      subtitle: string;
      tooltip: string;
    };
    portfolio: {
      title: string;
      ctaLabel: string;
      detailImpactLabel: string;
      detailStackLabel: string;
      filterAllLabel: string;
    };
    blog: {
      title: string;
      viewAllLabel: string;
      readLabel: string;
    };
    contact: {
      title: string;
      subtitle: string;
      emailLabel: string;
      email: string;
      submitLabel: string;
      placeholders: {
        name: string;
        email: string;
        company: string;
        message: string;
        budget: string;
      };
      messages: {
        success: string;
        error: string;
        sending: string;
      };
    };
  };
  trustLine: string;
  footer: {
    rights: string;
  };
  socials: SocialLink[];
  seo: {
    title: string;
    description: string;
  };
};

export type ContactRequest = {
  name: string;
  email: string;
  company?: string;
  message: string;
  budget?: string;
};
