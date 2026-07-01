import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { JobForm } from "@/components/admin/job-form";
import { adminGetJob } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/career/$id")({
  loader: async ({ params }) => adminGetJob({ data: params.id }),
  component: EditJobPage,
});

function EditJobPage() {
  const job = Route.useLoaderData();
  return (
    <div>
      <AdminPageHeader title={`Edit ${job.title}`} description="Update this job listing." />
      <JobForm initial={job} />
    </div>
  );
}
