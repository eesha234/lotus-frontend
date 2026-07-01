import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { adminListCandidates, adminSetCandidateStatus } from "@/fns/cms";
import type { CandidateStatus } from "@/lib/cms-types";

export const Route = createFileRoute("/admin/_authed/career/candidates")({
  loader: async () => adminListCandidates(),
  component: AdminCandidatesList,
});

function CandidateStatusBadge({ status }: { status: CandidateStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        status === "new"
          ? "border border-violet/40 bg-violet/10 text-violet-glow"
          : "border border-border bg-secondary text-muted-foreground"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${status === "new" ? "bg-violet-glow" : "bg-muted-foreground"}`} />
      {status === "new" ? "New" : "Reviewed"}
    </span>
  );
}

function AdminCandidatesList() {
  const candidates = Route.useLoaderData();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = candidates.filter(
    (c) =>
      c.fullName.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase()) ||
      c.role.toLowerCase().includes(query.toLowerCase()),
  );

  const toggleStatus = async (id: string, current: CandidateStatus) => {
    setUpdatingId(id);
    try {
      await adminSetCandidateStatus({ data: { id, status: current === "new" ? "reviewed" : "new" } });
      await router.invalidate();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <AdminPageHeader title="Candidates" description={`${candidates.length} applications received`} />

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, email, or role…"
        className="mb-5 w-full max-w-sm rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
      />

      <div className="overflow-hidden rounded-2xl border border-border/60">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role applied for</th>
              <th className="px-5 py-3 font-medium">Resume</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((c) => (
              <tr key={c.id} className="align-top transition-colors hover:bg-accent/40">
                <td className="px-5 py-4 font-medium text-foreground">
                  {c.fullName}
                  {c.phone ? <div className="mt-0.5 text-xs font-normal text-muted-foreground">{c.phone}</div> : null}
                </td>
                <td className="px-5 py-4 text-muted-foreground">{c.email}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.role || "General application"}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.resumeFileName ?? "—"}</td>
                <td className="px-5 py-4 text-muted-foreground">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-4">
                  <CandidateStatusBadge status={c.status} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end">
                    <button
                      onClick={() => toggleStatus(c.id, c.status)}
                      disabled={updatingId === c.id}
                      className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow disabled:opacity-50"
                    >
                      Mark {c.status === "new" ? "reviewed" : "new"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-muted-foreground">
                  No applications yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
