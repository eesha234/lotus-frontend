import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  BarChart3,
  Wallet,
  Bot,
  LineChart,
  ShieldCheck,
  Clock,
  Settings2,
  ChevronRight,
} from "lucide-react";
import { SiteHeader, SiteFooter, PetalMark } from "@/components/site-layout";

export const Route = createFileRoute("/")({
  component: Home,
});

function DashboardMockup() {
  const nav = [
    { label: "Overview", active: true },
    { label: "Reports", active: false },
    { label: "Reconciliation", active: false },
    { label: "Automation", active: false },
    { label: "Industries", active: false },
  ];
  const stats = [
    { x: 188, label: "Reconciled", val: "$1.24B", delta: "+12.4%", up: true },
    { x: 318, label: "Automations", val: "320+", delta: "+18", up: true },
    { x: 448, label: "Reports / mo", val: "4,800", delta: "-2.1%", up: false },
  ];
  const rows = [
    { name: "ACH Batch Reconciliation", amount: "$482,910", status: "Matched", color: "oklch(0.72 0.085 152)" },
    { name: "Vendor Invoice Sync — Q3", amount: "$118,240", status: "Automated", color: "oklch(0.72 0.085 152)" },
    { name: "Payroll Ledger Reconciliation", amount: "$906,110", status: "Review", color: "oklch(0.78 0.13 85)" },
    { name: "Card Settlement Reconciliation", amount: "$54,375", status: "Matched", color: "oklch(0.72 0.085 152)" },
  ];
  const font = "ui-sans-serif, system-ui, sans-serif";
  return (
    <svg viewBox="0 0 560 480" className="h-full w-full" xmlns="http://www.w3.org/2000/svg" fontFamily={font}>
      <rect width="560" height="480" rx="16" fill="oklch(0.18 0.018 175)" />

      {/* Sidebar */}
      <rect x="20" y="20" width="150" height="440" rx="12" fill="oklch(0.21 0.02 175)" />
      <circle cx="38" cy="40" r="6" fill="oklch(0.72 0.085 152)" />
      <text x="52" y="44" fontSize="11" fontWeight="700" fill="oklch(0.94 0.01 280)">Centraverse</text>
      {nav.map((n, i) => (
        <g key={n.label}>
          <rect
            x="32"
            y={75 + i * 34}
            width="126"
            height="26"
            rx="6"
            fill={n.active ? "oklch(0.72 0.085 152 / 0.25)" : "transparent"}
          />
          <text
            x="44"
            y={92 + i * 34}
            fontSize="10.5"
            fill={n.active ? "oklch(0.92 0.04 140)" : "oklch(0.62 0.02 150)"}
            fontWeight={n.active ? 600 : 400}
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* Top bar */}
      <rect x="188" y="20" width="352" height="34" rx="8" fill="oklch(0.225 0.022 175)" />
      <text x="200" y="41" fontSize="12.5" fontWeight="600" fill="oklch(0.97 0.006 100)">Executive Dashboard</text>
      <rect x="448" y="28" width="80" height="16" rx="8" fill="oklch(0.72 0.085 152)" />
      <text x="488" y="39.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="oklch(0.18 0.02 175)">Export</text>

      {/* Stat cards */}
      {stats.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="66" width="116" height="64" rx="10" fill="oklch(0.235 0.022 175)" stroke="oklch(1 0 0 / 0.08)" />
          <text x={c.x + 12} y="84" fontSize="9" fill="oklch(0.66 0.02 150)">{c.label}</text>
          <text x={c.x + 12} y="108" fontSize="17" fontWeight="700" fill="oklch(0.97 0.006 100)">{c.val}</text>
          <text
            x={c.x + 12}
            y="122"
            fontSize="9"
            fontWeight="600"
            fill={c.up ? "oklch(0.72 0.085 152)" : "oklch(0.7 0.15 30)"}
          >
            {c.up ? "▲" : "▼"} {c.delta}
          </text>
        </g>
      ))}

      {/* Line chart */}
      <rect x="188" y="142" width="232" height="160" rx="10" fill="oklch(0.235 0.022 175)" stroke="oklch(1 0 0 / 0.08)" />
      <text x="200" y="162" fontSize="11" fontWeight="600" fill="oklch(0.92 0.015 130)">Revenue Trend</text>
      <text x="408" y="162" fontSize="9" fontWeight="600" textAnchor="end" fill="oklch(0.72 0.085 152)">$1.24B</text>
      <polyline
        points="200,260 230,240 260,250 290,210 320,225 350,190 380,200 410,170"
        fill="none"
        stroke="oklch(0.76 0.09 142)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <polyline
        points="200,260 230,240 260,250 290,210 320,225 350,190 380,200 410,170 410,290 200,290"
        fill="oklch(0.72 0.085 152 / 0.12)"
        stroke="none"
      />
      {["Jan", "Mar", "May", "Jul"].map((m, i) => (
        <text key={m} x={200 + i * 70} y="298" fontSize="8" fill="oklch(0.55 0.02 150)">{m}</text>
      ))}

      {/* Donut chart */}
      <rect x="432" y="142" width="108" height="160" rx="10" fill="oklch(0.235 0.022 175)" stroke="oklch(1 0 0 / 0.08)" />
      <text x="452" y="162" fontSize="10" fontWeight="600" fill="oklch(0.92 0.015 130)">Automation</text>
      <circle cx="486" cy="205" r="42" fill="none" stroke="oklch(0.72 0.085 152)" strokeWidth="14" strokeDasharray="180 264" />
      <circle cx="486" cy="205" r="42" fill="none" stroke="oklch(0.42 0.03 150)" strokeWidth="14" strokeDasharray="84 264" strokeDashoffset="-180" />
      <text x="486" y="201" fontSize="17" fontWeight="700" textAnchor="middle" fill="oklch(0.97 0.006 100)">68%</text>
      <text x="486" y="214" fontSize="7.5" textAnchor="middle" fill="oklch(0.6 0.02 150)">automated</text>
      <text x="486" y="266" fontSize="8" textAnchor="middle" fill="oklch(0.64 0.02 150)">320 workflows live</text>

      {/* Table */}
      <rect x="188" y="314" width="352" height="146" rx="10" fill="oklch(0.235 0.022 175)" stroke="oklch(1 0 0 / 0.08)" />
      <text x="200" y="333" fontSize="11" fontWeight="600" fill="oklch(0.92 0.015 130)">Recent Reconciliations</text>
      <text x="520" y="333" fontSize="8" textAnchor="end" fill="oklch(0.6 0.02 150)">This week</text>
      {rows.map((r, i) => (
        <g key={r.name}>
          <rect x="200" y={350 + i * 24} width="316" height="16" rx="4" fill="oklch(0.26 0.022 175)" />
          <circle cx="210" cy={358 + i * 24} r="3" fill={r.color} />
          <text x="220" y={361 + i * 24} fontSize="8" fill="oklch(0.85 0.015 130)">{r.name}</text>
          <text x="440" y={361 + i * 24} fontSize="8" fontWeight="600" fill="oklch(0.9 0.01 130)">{r.amount}</text>
          <text x="508" y={361 + i * 24} fontSize="7.5" fontWeight="600" textAnchor="end" fill={r.color}>{r.status}</text>
        </g>
      ))}
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid" />
      <PetalMark className="pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] opacity-[0.06] md:-left-16 md:-top-10" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-20 lg:grid-cols-2 lg:gap-8 lg:pt-28">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_8px_var(--violet)]" />
            Managed solutions, built for modern operations
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-gradient md:text-6xl">
            <span className="font-display-italic font-medium">Evolution</span> is in our DNA.
            <br />
            <span className="text-gradient-violet">Intelligent business solutions</span> built for modern operations.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Lotus Analytics is a managed solutions and business technology company delivering
            reporting, reconciliation, automation, custom development, and operational support — all under one roof.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
            >
              Talk to our team <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-surface-elevated"
            >
              Explore services
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-violet/30 via-transparent to-violet-glow/20 blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-border card-premium p-3">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: Wallet, label: "Affordable & Transparent Pricing" },
    { icon: Clock, label: "24/7 Support" },
    { icon: Settings2, label: "Customizable Solutions" },
    { icon: ShieldCheck, label: "Industry Expertise" },
  ];
  return (
    <section id="about" className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
              <Icon className="h-4 w-4 text-violet-glow" />
            </div>
            <span className="text-sm text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const items = [
    {
      icon: Wallet,
      title: "Accounting & Finance",
      desc: "End-to-end finance support, month-end close, and management reporting delivered as a managed service.",
    },
    {
      icon: BarChart3,
      title: "Reconciliation",
      desc: "Automated, audit-ready reconciliations across systems, accounts, and high-volume transaction streams.",
    },
    {
      icon: Bot,
      title: "RPA & Automation",
      desc: "Bots and workflows that retire repetitive work across finance, operations, and back-office processes.",
    },
    {
      icon: LineChart,
      title: "Custom Insights & Reporting",
      desc: "Tailored BI dashboards and reporting pipelines that turn operational data into clear decisions.",
    },
  ];
  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-violet-glow">
            What we deliver
          </span>
          <h2 className="mt-3 text-4xl font-bold text-gradient md:text-5xl">
            A managed solutions stack for modern operations
          </h2>
          <p className="mt-4 text-muted-foreground">
            Reporting, reconciliation, automation, and custom development — engineered to plug
            directly into how your business actually runs.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1"
            >
              <div className="mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40">
                <Icon className="h-5 w-5 text-violet-glow" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <Link
                to="/services"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100"
              >
                Learn more <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", title: "Assess", desc: "We map processes, data, and gaps." },
    { n: "02", title: "Build / Automate", desc: "Pipelines, bots, and reporting go live." },
    { n: "03", title: "Support / Optimize", desc: "Continuous managed operations." },
  ];
  return (
    <section className="border-y border-border/60 bg-surface/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="flex items-start gap-4 rounded-xl border border-border bg-surface/60 p-5">
              <span className="font-display text-2xl font-bold text-gradient-violet">{s.n}</span>
              <div>
                <h4 className="text-base font-semibold text-foreground">{s.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Flagship() {
  const bullets = [
    "Unified reporting across finance, ops, and supply chain",
    "Built-in reconciliation and exception workflows",
    "Embedded automation with audit trails",
  ];
  return (
    <section id="solutions" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border card-premium">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-violet/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl" />
          <div className="relative grid gap-10 p-10 md:grid-cols-2 md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow">
                Flagship platform
              </span>
              <h3 className="mt-4 font-display text-4xl font-bold text-gradient md:text-5xl">
                Centraverse
              </h3>
              <p className="mt-4 max-w-md text-muted-foreground">
                Our flagship reporting, reconciliation, and asset tracking platform — a single
                operational fabric for finance and operations teams.
              </p>
              <ul className="mt-6 space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-glow" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/centraverse"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
              >
                Request a walkthrough <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { k: "Reconciled", v: "$1.24B", s: "monthly volume" },
                  { k: "Automations", v: "320+", s: "production bots" },
                  { k: "Reports", v: "4,800", s: "delivered / mo" },
                  { k: "Uptime", v: "99.98%", s: "managed ops" },
                ].map((m) => (
                  <div key={m.k} className="rounded-xl border border-border bg-surface-elevated/60 p-5">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.k}</div>
                    <div className="mt-2 font-display text-2xl font-bold text-foreground">{m.v}</div>
                    <div className="text-xs text-muted-foreground">{m.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const items = [
    "Retail & E-commerce",
    "Manufacturing",
    "Logistics & Supply Chain",
    "Financial Services",
    "Healthcare",
    "Real Estate",
    "Professional Services",
    "Technology",
  ];
  return (
    <section id="industries" className="border-t border-border/60 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-foreground">Industries we serve</h3>
          <span className="text-sm text-muted-foreground">Cross-sector managed operations expertise</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((i) => (
            <span
              key={i}
              className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-violet/50 hover:text-violet-glow"
            >
              {i}
            </span>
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
            Ready to evolve your operations?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Let's scope a managed solution tailored to your reporting, reconciliation, and automation needs.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5">
              Book a discovery call <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/testimonials" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-elevated">
              View case studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <TrustStrip />
      <Services />
      <Process />
      <Flagship />
      <Industries />
      <CTA />
      <SiteFooter />
    </main>
  );
}
