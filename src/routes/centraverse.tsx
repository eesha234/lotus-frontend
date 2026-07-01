import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader, SiteFooter, SectionLabel } from "@/components/site-layout";

export const Route = createFileRoute("/centraverse")({
  component: CentraversePage,
});

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow">
          Flagship platform
        </span>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-gradient md:text-6xl">
          Centraverse
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Our flagship reporting, reconciliation, and asset tracking platform — a single operational
          fabric that unifies finance and operations data into one governed, real-time source of truth.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            Request a walkthrough <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-elevated"
          >
            See all products
          </Link>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { k: "Reconciled", v: "$1.24B", s: "monthly volume" },
    { k: "Automations", v: "320+", s: "production bots" },
    { k: "Reports", v: "4,800", s: "delivered / mo" },
    { k: "Uptime", v: "99.98%", s: "managed ops" },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((m) => (
            <div key={m.k} className="rounded-2xl border border-border bg-surface-elevated/60 p-6">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.k}</div>
              <div className="mt-2 font-display text-3xl font-bold text-gradient-violet">{m.v}</div>
              <div className="text-xs text-muted-foreground">{m.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Modules() {
  const modules = [
    {
      title: "Unified Reporting",
      desc: "A single governed view across finance, ops, and supply chain — fed by real-time pipelines from your existing systems.",
      points: ["Drag-and-drop dashboards", "Scheduled report delivery", "Role-based access"],
    },
    {
      title: "Reconciliation Engine",
      desc: "Built-in reconciliation and exception workflows for high-volume transaction streams across banks and ledgers.",
      points: ["Rule-based & ML-assisted matching", "Exception approvals", "Full audit trails"],
    },
    {
      title: "Embedded Automation",
      desc: "Workflow automation embedded directly in the platform, with monitoring and audit trails built in from day one.",
      points: ["Visual workflow builder", "Bot health monitoring", "Version-controlled automations"],
    },
  ];
  return (
    <section className="border-y border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <SectionLabel>Platform modules</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-bold text-gradient md:text-4xl">
            One platform, three operational pillars
          </h2>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {modules.map((m) => (
            <div key={m.title} className="rounded-2xl p-6 card-premium">
              <h3 className="text-lg font-semibold text-foreground">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
              <ul className="mt-5 space-y-2">
                {m.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-glow" />
                    {p}
                  </li>
                ))}
              </ul>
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
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-violet/40 bg-gradient-to-br from-violet/20 via-surface to-surface p-10 text-center md:p-14">
          <div className="absolute inset-0 -z-10 bg-hero-radial opacity-60" />
          <h3 className="font-display text-3xl font-bold text-gradient md:text-4xl">
            See Centraverse in action
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Book a walkthrough tailored to your reporting, reconciliation, and automation needs.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            Book a walkthrough <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CentraversePage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Stats />
      <Modules />
      <CTA />
      <SiteFooter />
    </main>
  );
}
