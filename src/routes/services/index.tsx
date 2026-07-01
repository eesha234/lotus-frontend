import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { getPublishedServices } from "@/fns/cms";

export const Route = createFileRoute("/services/")({
  loader: async () => getPublishedServices(),
  component: ServicesPage,
});

function ServicesPage() {
  const services = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Services"
        title="Managed services for finance and operations"
        description="From day-to-day finance support to automation and consulting — our team plugs in as an extension of yours."
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group relative flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1"
              >
                <h3 className="text-lg font-semibold text-foreground">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100">
                  View service details <ChevronRight className="h-3.5 w-3.5" />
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
