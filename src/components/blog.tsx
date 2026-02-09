import Link from "next/link";
import type { Post, SiteConfig } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";

export function Blog({ posts, config }: { posts: Post[]; config: SiteConfig }) {
  return (
    <MotionSection className="cm-container py-20" id="insights">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
              {config.sections.labels.insights}
            </p>
            <h2 className="section-title">{config.sections.blog.title}</h2>
          </div>
          <Link href="/blog" className="text-sm font-semibold text-cm-accent">
            {config.sections.blog.viewAllLabel}
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <div key={post.slug} className="glass-card p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-cm-muted">
                {post.category}
              </p>
              <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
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
    </MotionSection>
  );
}
