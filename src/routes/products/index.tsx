import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { getPublishedProducts } from "@/fns/cms";

export const Route = createFileRoute("/products/")({
  loader: async () => getPublishedProducts(),
  component: ProductsPage,
});

function ProductsPage() {
  const products = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Products"
        title="Platforms built for modern operations"
        description="A managed solutions stack covering reporting, reconciliation, automation, and analytics — designed to plug directly into how your business runs."
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="group relative flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1"
              >
                <span className="w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow">
                  {p.category}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100">
                  View product details <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border/60 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h3 className="font-display text-2xl font-bold text-foreground">Not sure which product fits?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us about your operations and we'll recommend the right combination.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            Talk to our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
