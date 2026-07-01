import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

export const NAV_LINKS: Array<{ label: string; to: string }> = [
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "Centraverse", to: "/centraverse" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blogs", to: "/blogs" },
  { label: "Career", to: "/career" },
  { label: "Contact", to: "/contact" },
];

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-white p-1.5 shadow-[0_0_20px_-4px_rgba(255,255,255,0.4)]">
        <img src="/logo.png" alt="Lotus Analytics" className="h-full w-full object-contain" />
      </div>
      <span className="font-display text-[17px] font-bold tracking-tight text-foreground">
        Lotus<span className="text-muted-foreground font-semibold"> Analytics</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:font-medium"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-md border border-border text-foreground xl:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-72 border-l border-border bg-background p-6">
            <div className="mb-8 flex items-center justify-between">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-md border border-border text-foreground"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm text-foreground/90 transition-colors hover:bg-surface-elevated data-[status=active]:bg-surface-elevated data-[status=active]:text-violet-glow"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const cols = [
    {
      h: "Company",
      l: [
        { label: "About company", to: "/about" },
        { label: "Centraverse", to: "/centraverse" },
        { label: "Testimonials & partners", to: "/testimonials" },
        { label: "Contact us", to: "/contact" },
      ],
    },
    {
      h: "Offerings",
      l: [
        { label: "Products", to: "/products" },
        { label: "Services", to: "/services" },
        { label: "Blogs", to: "/blogs" },
      ],
    },
    {
      h: "Career",
      l: [
        { label: "Job listings", to: "/career/jobs" },
        { label: "Apply now", to: "/career/apply" },
        { label: "About career", to: "/career" },
      ],
    },
  ];
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Lotus Analytics — a managed solutions and business technology company delivering
              reporting, reconciliation, automation, and custom development.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">{c.h}</h5>
              <ul className="space-y-2">
                {c.l.map((i) => (
                  <li key={i.label}>
                    <Link to={i.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Lotus Analytics. All rights reserved.</span>
          <span>Evolution is in our DNA.</span>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid" />
      <PetalMark className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.07] md:-right-10 md:-top-32 md:h-[520px] md:w-[520px]" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-violet-glow">{eyebrow}</span>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-gradient md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Brand signature: an abstract lotus petal-fan, echoing the mark in the logo. Used as a quiet watermark. */
export function PetalMark({ className }: { className?: string }) {
  const petal = (rotate: number, scale: number, opacity: number) => (
    <ellipse
      cx="0"
      cy="-58"
      rx="26"
      ry="60"
      fill="currentColor"
      opacity={opacity}
      transform={`rotate(${rotate}) scale(${scale})`}
    />
  );
  return (
    <svg viewBox="-100 -130 200 140" className={className} aria-hidden="true">
      <g className="text-violet-glow" transform="translate(0,8)">
        {petal(-48, 0.82, 0.5)}
        {petal(-24, 0.94, 0.65)}
        {petal(0, 1, 0.85)}
        {petal(24, 0.94, 0.65)}
        {petal(48, 0.82, 0.5)}
      </g>
    </svg>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-medium uppercase tracking-[0.18em] text-violet-glow">{children}</span>
  );
}
