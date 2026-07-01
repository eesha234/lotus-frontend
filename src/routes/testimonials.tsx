import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero, SectionLabel } from "@/components/site-layout";
import { testimonials, partners } from "@/lib/mock-data";

export const Route = createFileRoute("/testimonials")({
  component: TestimonialsPage,
});

function TestimonialsGrid() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-7 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="relative rounded-2xl p-7 card-premium">
              <Quote className="h-7 w-7 text-violet/40" />
              <p className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet/30 to-violet-glow/20 ring-1 ring-violet/30" />
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <SectionLabel>Trusted by</SectionLabel>
          <h2 className="mt-3 font-display text-2xl font-bold text-foreground md:text-3xl">
            Partners & clients
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex h-20 items-center justify-center rounded-xl border border-border bg-surface-elevated/60 px-4 text-center text-xs font-medium text-muted-foreground"
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h3 className="font-display text-2xl font-bold text-foreground">Want to be our next success story?</h3>
        <p className="mt-2 text-sm text-muted-foreground">Let's talk about your operations and where automation could help.</p>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
        >
          Talk to our team <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Testimonials & partners"
        title="Trusted across industries"
        description="Hear from the finance and operations teams who run on Lotus Analytics every day."
      />
      <TestimonialsGrid />
      <Partners />
      <CTA />
      <SiteFooter />
    </main>
  );
}
