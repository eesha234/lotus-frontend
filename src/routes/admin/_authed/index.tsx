import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, Mail, Newspaper, Package, Users, Wrench } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { adminDashboardStats } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/")({
  loader: async () => adminDashboardStats(),
  component: AdminDashboard,
});

const CARDS = [
  { key: "products" as const, label: "Products", to: "/admin/products", icon: Package },
  { key: "services" as const, label: "Services", to: "/admin/services", icon: Wrench },
  { key: "blogs" as const, label: "Blogs", to: "/admin/blogs", icon: Newspaper },
  { key: "jobs" as const, label: "Career", to: "/admin/career", icon: Briefcase },
];

function AdminDashboard() {
  const stats = Route.useLoaderData();

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Manage the content that powers the public Lotus Analytics site."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map(({ key, label, to, icon: Icon }) => {
          const data = stats[key];
          return (
            <Link key={key} to={to} className="group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10">
                  <Icon className="h-5 w-5 text-violet-glow" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-4 text-3xl font-bold text-foreground">{data.total}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {label} · {data.published} published
              </p>
            </Link>
          );
        })}

        <Link
          to="/admin/career/candidates"
          className="group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1"
        >
          <div className="flex items-center justify-between">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10">
              <Users className="h-5 w-5 text-violet-glow" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-4 text-3xl font-bold text-foreground">{stats.candidates.total}</p>
          <p className="mt-1 text-sm text-muted-foreground">Candidates · {stats.candidates.new} new</p>
        </Link>

        <Link to="/admin/contact" className="group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10">
              <Mail className="h-5 w-5 text-violet-glow" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-4 text-3xl font-bold text-foreground">{stats.enquiries.total}</p>
          <p className="mt-1 text-sm text-muted-foreground">Contact enquiries</p>
        </Link>
      </div>

      <div className="mt-10 rounded-2xl border border-border/60 bg-surface/40 p-6">
        <h2 className="font-display text-base font-semibold text-foreground">Quick tips</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>• Set an item to <span className="text-foreground">Draft</span> to hide it from the public site without deleting it.</li>
          <li>• Slugs are generated automatically from the name/title — public URLs update when you rename an item.</li>
          <li>• Content currently persists to local JSON files; connect a real database before going to production.</li>
        </ul>
      </div>
    </div>
  );
}
