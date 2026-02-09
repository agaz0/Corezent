import "server-only";
import mongoose, { Schema, model, models } from "mongoose";

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true }
  },
  { timestamps: true }
);

const TechSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true }
  },
  { timestamps: true }
);

const ProjectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    impact: { type: String, required: true },
    techStack: [{ type: String }],
    image: { type: String, required: true }
  },
  { timestamps: true }
);

const PostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true },
    author: { type: String, required: true },
    readTime: { type: String, required: true },
    publishedAt: { type: String, required: true }
  },
  { timestamps: true }
);

const StatSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true }
  },
  { timestamps: true }
);

const ContactSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String },
    message: { type: String, required: true },
    budget: { type: String }
  },
  { timestamps: true }
);

const SiteConfigSchema = new Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    nav: [
      {
        label: { type: String, required: true },
        href: { type: String, required: true }
      }
    ],
    hero: {
      badge: { type: String, required: true },
      headline: { type: String, required: true },
      subheadline: { type: String, required: true },
      primaryCta: {
        label: { type: String, required: true },
        href: { type: String, required: true }
      },
      secondaryCta: {
        label: { type: String, required: true },
        href: { type: String, required: true }
      },
      highlights: [{ type: String }]
    },
    about: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      highlights: [{ type: String }]
    },
    whyChoose: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      points: [{ type: String }]
    },
    sections: {
      labels: {
        about: { type: String, required: true },
        services: { type: String, required: true },
        technology: { type: String, required: true },
        portfolio: { type: String, required: true },
        insights: { type: String, required: true },
        contact: { type: String, required: true },
        why: { type: String, required: true }
      },
      services: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true }
      },
      technology: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        tooltip: { type: String, required: true }
      },
      portfolio: {
        title: { type: String, required: true },
        ctaLabel: { type: String, required: true },
        detailImpactLabel: { type: String, required: true },
        detailStackLabel: { type: String, required: true },
        filterAllLabel: { type: String, required: true }
      },
      blog: {
        title: { type: String, required: true },
        viewAllLabel: { type: String, required: true },
        readLabel: { type: String, required: true }
      },
      contact: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        emailLabel: { type: String, required: true },
        email: { type: String, required: true },
        submitLabel: { type: String, required: true },
        placeholders: {
          name: { type: String, required: true },
          email: { type: String, required: true },
          company: { type: String, required: true },
          message: { type: String, required: true },
          budget: { type: String, required: true }
        },
        messages: {
          success: { type: String, required: true },
          error: { type: String, required: true },
          sending: { type: String, required: true }
        }
      }
    },
    footer: {
      rights: { type: String, required: true }
    },
    trustLine: { type: String, required: true },
    socials: [
      {
        label: { type: String, required: true },
        href: { type: String, required: true }
      }
    ],
    seo: {
      title: { type: String, required: true },
      description: { type: String, required: true }
    }
  },
  { timestamps: true }
);

export const ServiceModel = models.Service || model("Service", ServiceSchema);
export const TechModel = models.Tech || model("Tech", TechSchema);
export const ProjectModel = models.Project || model("Project", ProjectSchema);
export const PostModel = models.Post || model("Post", PostSchema);
export const StatModel = models.Stat || model("Stat", StatSchema);
export const ContactModel = models.Contact || model("Contact", ContactSchema);
export const SiteConfigModel = models.SiteConfig || model("SiteConfig", SiteConfigSchema);

export type ServiceDocument = mongoose.InferSchemaType<typeof ServiceSchema>;
export type TechDocument = mongoose.InferSchemaType<typeof TechSchema>;
export type ProjectDocument = mongoose.InferSchemaType<typeof ProjectSchema>;
export type PostDocument = mongoose.InferSchemaType<typeof PostSchema>;
export type StatDocument = mongoose.InferSchemaType<typeof StatSchema>;
export type ContactDocument = mongoose.InferSchemaType<typeof ContactSchema>;
export type SiteConfigDocument = mongoose.InferSchemaType<typeof SiteConfigSchema>;
