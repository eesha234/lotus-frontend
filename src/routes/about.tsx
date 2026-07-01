import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Wallet, Clock, Settings2, Target, Eye, Heart } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero, SectionLabel } from "@/components/site-layout";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function Mission() {
  const cards = [
    { icon: Target, title: "Mission", desc: "Help operations and finance teams run on clean data and reliable automation — without the overhead of building it in-house." },
    { icon: Eye, title: "Vision", desc: "To be the managed solutions layer that modern operations teams build on, across every industry we serve." },
    { icon: Heart, title: "Values", desc: "Transparency, ownership, and genuine partnership — we measure success by our clients' operational outcomes." },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl p-6 card-premium">
              <div className="mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40">
                <Icon className="h-5 w-5 text-violet-glow" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <SectionLabel>Our story</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-bold text-gradient md:text-4xl">
            Built by operators, for operators
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            We started small, solving reconciliation headaches for a handful of finance teams.
            Those same problems kept showing up — so we built Centraverse to solve them at scale.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Today we support businesses across retail, manufacturing, logistics, healthcare, and more.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            Talk to our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { v: "2018", k: "Founded" },
            { v: "120+", k: "Clients served" },
            { v: "8", k: "Industries" },
            { v: "99.98%", k: "Managed uptime" },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-border bg-surface-elevated/60 p-6 text-center">
              <div className="font-display text-3xl font-bold text-gradient-violet">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Wallet, label: "Affordable & Transparent Pricing" },
    { icon: Clock, label: "24/7 Support" },
    { icon: Settings2, label: "Customizable Solutions" },
    { icon: ShieldCheck, label: "Industry Expertise" },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel>Why Lotus Analytics</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-bold text-gradient md:text-4xl">
            What sets us apart
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-start gap-3 rounded-2xl p-6 card-premium">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40">
                <Icon className="h-5 w-5 text-violet-glow" />
              </div>
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  const team = [
    { name: "Arjun Kapoor", role: "Founder & CEO" },
    { name: "Sara Iyer", role: "Head of Operations" },
    { name: "Vikram Shah", role: "Head of Engineering" },
    { name: "Meera Joshi", role: "Head of Client Success" },
  ];
  return (
    <section className="border-t border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-bold text-foreground">Leadership</h2>
          <span className="text-sm text-muted-foreground">The people steering Lotus Analytics</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-2xl p-6 text-center card-premium">
              <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-violet/30 to-violet-glow/20 ring-1 ring-violet/30" />
              <h4 className="mt-4 text-sm font-semibold text-foreground">{m.name}</h4>
              <p className="text-xs text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="About company"
        title="Evolution is in our DNA."
        description="Lotus Analytics is a managed solutions and business technology company — we help operations and finance teams run on clean data, automated workflows, and a single source of truth."
      >
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          {["Reporting", "Reconciliation", "Automation", "Custom development"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-foreground/90">
              <Check className="h-4 w-4 text-violet-glow" /> {i}
            </li>
          ))}
        </ul>
      </PageHero>
      <Mission />
      <Story />
      <WhyUs />
      <Leadership />
      <SiteFooter />
    </main>
  );
}
