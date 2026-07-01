import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { getPublishedBlogs } from "@/fns/cms";

export const Route = createFileRoute("/blogs/")({
  loader: async () => getPublishedBlogs(),
  component: BlogsPage,
});

function BlogsPage() {
  const blogPosts = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Blogs"
        title="Insights on reporting, reconciliation & automation"
        description="Perspectives from our team on running modern finance and operations."
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((b) => (
              <Link
                key={b.slug}
                to="/blogs/$slug"
                params={{ slug: b.slug }}
                className="group flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1"
              >
                <span className="w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow">
                  {b.category}
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{b.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{b.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {b.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {b.readTime}</span>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100">
                  Read article <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
