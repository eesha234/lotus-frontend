import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { getPublishedProductBySlug, getPublishedProducts } from "@/fns/cms";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => {
    const product = await getPublishedProductBySlug({ data: params.slug });
    if (!product) throw notFound();
    const all = await getPublishedProducts();
    return { product, all };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product, all } = Route.useLoaderData();
  const related = all.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to products
          </Link>
          <span className="mt-6 inline-block w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow">
            {product.category}
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-tight text-gradient md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {product.description}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl p-8 card-premium md:p-12">
            <h2 className="font-display text-2xl font-bold text-foreground">Key features</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-glow" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
            >
              Request a demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-surface/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="mb-8 font-display text-2xl font-bold text-foreground">Other products</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1"
              >
                <span className="w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow">
                  {p.category}
                </span>
                <h4 className="mt-4 text-base font-semibold text-foreground">{p.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
