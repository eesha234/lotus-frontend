import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Briefcase, LayoutDashboard, LogOut, Mail, Newspaper, Package, Users, Wrench } from "lucide-react";
import type { ReactNode } from "react";

import { logoutAdmin } from "@/fns/auth";

const ADMIN_NAV = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Services", to: "/admin/services", icon: Wrench },
  { label: "Blogs", to: "/admin/blogs", icon: Newspaper },
  { label: "Career", to: "/admin/career", icon: Briefcase },
  { label: "Candidates", to: "/admin/career/candidates", icon: Users },
  { label: "Contact", to: "/admin/contact", icon: Mail },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleLogout = async () => {
    await logoutAdmin();
    navigate({ to: "/admin/login" });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-[1400px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-surface/60 px-4 py-6 md:flex">
          <div className="flex items-center gap-2.5 px-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white p-1.5">
              <img src="/logo.png" alt="Lotus Analytics" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-foreground">Lotus Analytics</p>
              <p className="text-[11px] text-muted-foreground">Admin CMS</p>
            </div>
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {ADMIN_NAV.map((item) => {
              const isExact = "exact" in item && item.exact;
              // Longest-prefix-wins so e.g. "/admin/career/candidates" doesn't also
              // light up the "Career" item when a more specific nav entry matches.
              const matchingItems = ADMIN_NAV.filter((n) =>
                "exact" in n && n.exact ? pathname === n.to : pathname.startsWith(n.to),
              );
              const bestMatch = matchingItems.reduce<(typeof ADMIN_NAV)[number] | null>(
                (best, n) => (!best || n.to.length > best.to.length ? n : best),
                null,
              );
              const active = isExact ? pathname === item.to : bestMatch?.to === item.to;
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-violet/15 font-medium text-violet-glow"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </aside>

        <main className="min-w-0 flex-1 px-6 py-8 md:px-10">
          <div className="flex items-center justify-between md:hidden">
            <span className="font-display text-sm font-bold text-foreground">Lotus Admin</span>
            <button onClick={handleLogout} className="text-xs text-muted-foreground underline">
              Log out
            </button>
          </div>
          <div className="mt-4 flex gap-1 overflow-x-auto pb-4 md:hidden">
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="shrink-0 rounded-full border border-border/60 px-3 py-1.5 text-xs text-muted-foreground data-[status=active]:border-violet/40 data-[status=active]:text-violet-glow"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: "published" | "draft" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        status === "published"
          ? "border border-violet/40 bg-violet/10 text-violet-glow"
          : "border border-border bg-secondary text-muted-foreground"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${status === "published" ? "bg-violet-glow" : "bg-muted-foreground"}`} />
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">{title}</h1>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
