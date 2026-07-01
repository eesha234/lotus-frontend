import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { ServiceForm } from "@/components/admin/service-form";
import { adminGetService } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/services/$id")({
  loader: async ({ params }) => adminGetService({ data: params.id }),
  component: EditServicePage,
});

function EditServicePage() {
  const service = Route.useLoaderData();
  return (
    <div>
      <AdminPageHeader title={`Edit ${service.name}`} description="Update this service listing." />
      <ServiceForm initial={service} />
    </div>
  );
}
