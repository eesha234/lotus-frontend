import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Briefcase } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { getPublishedJobs } from "@/fns/cms";

export const Route = createFileRoute("/career/jobs/")({
  loader: async () => getPublishedJobs(),
  component: JobsListPage,
});

function JobsListPage() {
  const jobListings = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero eyebrow="Career" title="Open job listings">
        <Link to="/career" className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to career
        </Link>
      </PageHero>
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-4">
            {jobListings.map((j) => (
              <Link
                key={j.slug}
                to="/career/jobs/$slug"
                params={{ slug: j.slug }}
                className="group flex flex-col gap-3 rounded-2xl p-6 card-premium transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-foreground">{j.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{j.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {j.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                    <span className="rounded-full border border-border px-2 py-0.5">{j.type}</span>
                  </div>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center gap-1 text-sm font-medium text-violet-glow opacity-70 transition-opacity group-hover:opacity-100">
                  View role <ArrowRight className="h-3.5 w-3.5" />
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
