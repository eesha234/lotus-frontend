import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { JobForm } from "@/components/admin/job-form";

export const Route = createFileRoute("/admin/_authed/career/new")({
  component: NewJobPage,
});

function NewJobPage() {
  return (
    <div>
      <AdminPageHeader title="New job listing" description="Create a new open role." />
      <JobForm />
    </div>
  );
}
