import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { ServiceForm } from "@/components/admin/service-form";

export const Route = createFileRoute("/admin/_authed/services/new")({
  component: NewServicePage,
});

function NewServicePage() {
  return (
    <div>
      <AdminPageHeader title="New service" description="Create a new service listing." />
      <ServiceForm />
    </div>
  );
}
