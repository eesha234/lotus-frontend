import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { getPublishedBlogBySlug, getPublishedBlogs } from "@/fns/cms";

export const Route = createFileRoute("/blogs/$slug")({
  loader: async ({ params }) => {
    const post = await getPublishedBlogBySlug({ data: params.slug });
    if (!post) throw notFound();
    const all = await getPublishedBlogs();
    return { post, all };
  },
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { post, all } = Route.useLoaderData();
  const more = all.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <article className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 md:py-20">
          <Link to="/blogs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blogs
          </Link>
          <span className="mt-6 inline-block w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-gradient md:text-4xl">
            {post.title}
          </h1>
          <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
          </div>
        </div>
      </article>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-5 text-base leading-relaxed text-foreground/90">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-surface/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="mb-8 font-display text-2xl font-bold text-foreground">More articles</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((b) => (
              <Link
                key={b.slug}
                to="/blogs/$slug"
                params={{ slug: b.slug }}
                className="rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1"
              >
                <h4 className="text-base font-semibold text-foreground">{b.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{b.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
