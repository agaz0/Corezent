import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getSiteConfig } from "@/lib/server-data";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  const config = await getSiteConfig();
  if (!post) {
    return {
      title: config.seo.title,
      description: config.seo.description
    };
  }

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogDetail({
  params
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <section className="cm-container py-24">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-sm uppercase tracking-[0.2em] text-cm-muted">
          {post.category} · {post.readTime}
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="text-lg text-cm-muted">{post.excerpt}</p>
        <div className="prose prose-slate max-w-none dark:prose-invert">
          {post.content.split("\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
