import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { adminListEnquiries } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/contact/")({
  loader: async () => adminListEnquiries(),
  component: AdminEnquiriesList,
});

function AdminEnquiriesList() {
  const enquiries = Route.useLoaderData();
  const [query, setQuery] = useState("");

  const filtered = enquiries.filter(
    (e) =>
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.email.toLowerCase().includes(query.toLowerCase()) ||
      e.company.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <AdminPageHeader title="Contact enquiries" description={`${enquiries.length} messages received`} />

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, email, or company…"
        className="mb-5 w-full max-w-sm rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
      />

      <div className="space-y-4">
        {filtered.map((e) => (
          <div key={e.id} className="rounded-2xl p-5 card-premium">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{e.name}</p>
                <p className="text-xs text-muted-foreground">
                  {e.email}
                  {e.company ? ` · ${e.company}` : ""}
                  {e.phone ? ` · ${e.phone}` : ""}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">{new Date(e.createdAt).toLocaleString()}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">{e.message}</p>
          </div>
        ))}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border/60 px-5 py-10 text-center text-muted-foreground">
            No enquiries yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}
