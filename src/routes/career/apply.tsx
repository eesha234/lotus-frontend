import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Upload } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { getPublishedJobs, submitApplication } from "@/fns/cms";

type ApplySearch = { role?: string };

export const Route = createFileRoute("/career/apply")({
  validateSearch: (search: Record<string, unknown>): ApplySearch => ({
    role: typeof search.role === "string" ? search.role : undefined,
  }),
  loader: async () => getPublishedJobs(),
  component: ApplyPage,
});

function ApplyPage() {
  const jobListings = Route.useLoaderData();
  const { role } = Route.useSearch();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      await submitApplication({
        data: {
          fullName: String(form.get("fullName") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          role: String(form.get("role") ?? ""),
          portfolioUrl: String(form.get("portfolioUrl") ?? ""),
          coverNote: String(form.get("coverNote") ?? ""),
          resumeFileName: fileName,
        },
      });
      setSubmitted(true);
    } catch {
      setError("Couldn't submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-background">
        <SiteHeader />
        <section className="flex min-h-[60vh] items-center justify-center px-6 py-20">
          <div className="max-w-md rounded-2xl p-8 text-center card-premium">
            <CheckCircle2 className="mx-auto h-12 w-12 text-violet-glow" />
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground">Application received</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Thanks for applying — our team will review your application and reach out if there's a fit.
            </p>
            <Link
              to="/career/jobs"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-2.5 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)]"
            >
              Browse more roles
            </Link>
          </div>
        </section>
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Career"
        title="Candidate application form"
        description={role ? `You're applying for: ${role}` : "Submit a general application — tell us where you'd fit best."}
      >
        <Link to="/career/jobs" className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to job listings
        </Link>
      </PageHero>

      <section className="py-16">
        <div className="mx-auto max-w-2xl px-6">
          <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl p-8 card-premium md:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Full name</label>
                <input name="fullName" required type="text" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
                <input name="email" required type="email" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="jane@email.com" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Phone</label>
                <input name="phone" required type="tel" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Position applying for</label>
                <select
                  name="role"
                  defaultValue={role ?? ""}
                  className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60"
                >
                  <option value="">General application</option>
                  {jobListings.map((j) => (
                    <option key={j.slug} value={j.title}>{j.title}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">LinkedIn / Portfolio URL</label>
              <input name="portfolioUrl" type="url" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="https://" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Cover note</label>
              <textarea name="coverNote" rows={4} className="w-full resize-none rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="Tell us why you'd be a great fit..." />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Resume</label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-surface px-3.5 py-6 text-sm text-muted-foreground hover:border-violet/50">
                <Upload className="h-4 w-4" />
                {fileName ?? "Click to upload PDF or DOCX"}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {submitting ? "Submitting…" : "Submit application"}
            </button>
            {error ? <p className="text-center text-sm text-destructive">{error}</p> : null}
          </form>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
