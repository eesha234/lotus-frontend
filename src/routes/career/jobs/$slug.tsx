import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Briefcase, Clock3 } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { getPublishedJobBySlug } from "@/fns/cms";

export const Route = createFileRoute("/career/jobs/$slug")({
  loader: async ({ params }) => {
    const job = await getPublishedJobBySlug({ data: params.slug });
    if (!job) throw notFound();
    return job;
  },
  component: JobDetailPage,
});

function JobDetailPage() {
  const job = Route.useLoaderData();

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 md:py-20">
          <Link to="/career/jobs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to jobs
          </Link>
          <h1 className="mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight text-gradient md:text-4xl">
            {job.title}
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{job.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {job.department}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</span>
            <span className="flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> {job.type}</span>
          </div>
          <Link
            to="/career/apply"
            search={{ role: job.title }}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            Apply for this role <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl p-6 card-premium">
              <h2 className="text-lg font-semibold text-foreground">Responsibilities</h2>
              <ul className="mt-4 space-y-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="text-sm leading-relaxed text-foreground/90">• {r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-6 card-premium">
              <h2 className="text-lg font-semibold text-foreground">Requirements</h2>
              <ul className="mt-4 space-y-3">
                {job.requirements.map((r) => (
                  <li key={r} className="text-sm leading-relaxed text-foreground/90">• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
