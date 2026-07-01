import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { AdminPageHeader, StatusBadge } from "@/components/admin/admin-shell";
import { adminDeleteService, adminListServices } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/services/")({
  loader: async () => adminListServices(),
  component: AdminServicesList,
});

function AdminServicesList() {
  const services = Route.useLoaderData();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = services.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This can't be undone.`)) return;
    setDeletingId(id);
    try {
      await adminDeleteService({ data: id });
      await router.invalidate();
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Services"
        description={`${services.length} total`}
        action={
          <Link
            to="/admin/services/new"
            className="inline-flex items-center gap-2 rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5"
          >
            <Plus className="h-4 w-4" /> New service
          </Link>
        }
      />

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search services…"
        className="mb-5 w-full max-w-sm rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
      />

      <div className="overflow-hidden rounded-2xl border border-border/60">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Updated</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((s) => (
              <tr key={s.id} className="transition-colors hover:bg-accent/40">
                <td className="px-5 py-4 font-medium text-foreground">{s.name}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-5 py-4 text-muted-foreground">{new Date(s.updatedAt).toLocaleDateString()}</td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <Link
                      to="/admin/services/$id"
                      params={{ id: s.id }}
                      className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(s.id, s.name)}
                      disabled={deletingId === s.id}
                      className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-muted-foreground">
                  No services found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
