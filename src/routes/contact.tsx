import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader, SiteFooter, PageHero } from "@/components/site-layout";
import { submitContactEnquiry } from "@/fns/cms";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactInfo() {
  const items = [
    { icon: Mail, label: "Email", value: "hello@lotusanalytics.com" },
    { icon: Phone, label: "Phone", value: "+91 98765 43210" },
    { icon: MapPin, label: "Office", value: "Jabalpur, Madhya Pradesh, India" },
  ];
  return (
    <div className="space-y-5">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-start gap-4 rounded-xl border border-border bg-surface-elevated/60 p-5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40">
            <Icon className="h-4.5 w-4.5 text-violet-glow" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
            <div className="mt-1 text-sm font-medium text-foreground">{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      await submitContactEnquiry({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          company: String(form.get("company") ?? ""),
          phone: String(form.get("phone") ?? ""),
          message: String(form.get("message") ?? ""),
        },
      });
      setSubmitted(true);
    } catch {
      setError("Couldn't send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl p-10 text-center card-premium">
        <CheckCircle2 className="h-12 w-12 text-violet-glow" />
        <h3 className="mt-4 font-display text-xl font-bold text-foreground">Message sent</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out — our team will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl p-8 card-premium md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Full name</label>
          <input name="name" required type="text" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="Jane Doe" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
          <input name="email" required type="email" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="jane@company.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Company</label>
          <input name="company" type="text" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="Company name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Phone</label>
          <input name="phone" type="tel" className="w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="+91 98765 43210" />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
        <textarea name="message" required rows={5} className="w-full resize-none rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60" placeholder="Tell us about your operations and what you're looking for..." />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {submitting ? "Sending…" : "Send message"}
      </button>
      {error ? <p className="text-center text-sm text-destructive">{error}</p> : null}
    </form>
  );
}

function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your operations"
        description="Tell us what you're working on — reporting, reconciliation, automation, or all three — and our team will get back to you within one business day."
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1fr_1.4fr]">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
