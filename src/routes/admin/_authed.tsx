import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AdminShell } from "@/components/admin/admin-shell";
import { checkAdminSession } from "@/fns/auth";

export const Route = createFileRoute("/admin/_authed")({
  beforeLoad: async () => {
    const { authenticated } = await checkAdminSession();
    if (!authenticated) {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminAuthedLayout,
});

function AdminAuthedLayout() {
  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}
