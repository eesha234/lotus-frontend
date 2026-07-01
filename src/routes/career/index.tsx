import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, TrendingUp, Users, Coffee } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero, SectionLabel } from "@/components/site-layout";
import { getPublishedJobs } from "@/fns/cms";
import type { CmsJob } from "@/lib/cms-types";

export const Route = createFileRoute("/career/")({
  loader: async () => getPublishedJobs(),
  component: CareerPage,
});

function Perks() {
  const perks = [
    { icon: Heart, title: "Health & wellness", desc: "Comprehensive health coverage for you and your family." },
    { icon: TrendingUp, title: "Growth & learning", desc: "Dedicated budget for courses, certifications, and conferences." },
    { icon: Users, title: "Remote-friendly", desc: "Flexible remote and hybrid options across most roles." },
    { icon: Coffee, title: "Real work-life balance", desc: "We mean it — sustainable pace, not burnout culture." },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel>Life at Lotus</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-bold text-gradient md:text-4xl">
            Why people stay
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl p-6 card-premium">
              <div className="mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40">
                <Icon className="h-5 w-5 text-violet-glow" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenRoles({ jobListings }: { jobListings: CmsJob[] }) {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>Open roles</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground">{jobListings.length} open positions</h2>
          </div>
          <Link to="/career/jobs" className="inline-flex items-center gap-2 text-sm font-medium text-violet-glow hover:text-violet">
            View all jobs <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-4">
          {jobListings.slice(0, 3).map((j) => (
            <Link
              key={j.slug}
              to="/career/jobs/$slug"
              params={{ slug: j.slug }}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface-elevated/60 p-5 transition-colors hover:border-violet/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h4 className="text-sm font-semibold text-foreground">{j.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{j.department} · {j.location} · {j.type}</p>
              </div>
              <span className="inline-flex w-fit items-center gap-1 text-xs font-medium text-violet-glow">
                View role <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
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
        <h3 className="font-display text-2xl font-bold text-foreground">Don't see the right role?</h3>
        <p className="mt-2 text-sm text-muted-foreground">We're always open to meeting great people. Send us your application anyway.</p>
        <Link
          to="/career/apply"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
        >
          Submit a general application <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function CareerPage() {
  const jobListings = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Career"
        title="Build the future of managed operations"
        description="We're a team of operators, engineers, and analysts solving real operational problems for businesses across industries."
      />
      <Perks />
      <OpenRoles jobListings={jobListings} />
      <CTA />
      <SiteFooter />
    </main>
  );
}
