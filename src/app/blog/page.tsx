import Link from "next/link";
import { getPosts, getSiteConfig } from "@/lib/server-data";

export default async function BlogPage() {
  const [posts, config] = await Promise.all([getPosts(), getSiteConfig()]);

  return (
    <section className="cm-container py-24">
      <div className="space-y-10">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
            {config.sections.labels.insights}
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {config.sections.blog.title}
          </h1>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <div key={post.slug} className="glass-card p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-cm-muted">
                {post.category}
              </p>
              <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-sm text-cm-muted">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-sm font-semibold text-cm-accent"
              >
                {config.sections.blog.readLabel} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
