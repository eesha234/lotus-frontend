import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { getPublishedServiceBySlug, getPublishedServices } from "@/fns/cms";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const service = await getPublishedServiceBySlug({ data: params.slug });
    if (!service) throw notFound();
    const all = await getPublishedServices();
    return { service, all };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service, all } = Route.useLoaderData();
  const related = all.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to services
          </Link>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-tight text-gradient md:text-5xl">
            {service.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {service.description}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl p-8 card-premium md:p-12">
            <h2 className="font-display text-2xl font-bold text-foreground">What's included</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-foreground/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-glow" />
                  {d}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
            >
              Get a quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-surface/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="mb-8 font-display text-2xl font-bold text-foreground">Other services</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1"
              >
                <h4 className="text-base font-semibold text-foreground">{s.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
