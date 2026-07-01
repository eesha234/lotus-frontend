import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Field, ListField, SaveBar, StatusSelect, TextArea, TextInput } from "@/components/admin/admin-form";
import type { CmsJob, ContentStatus } from "@/lib/cms-types";
import { adminSaveJob } from "@/fns/cms";

export function JobForm({ initial }: { initial?: CmsJob }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [department, setDepartment] = useState(initial?.department ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [type, setType] = useState(initial?.type ?? "Full-time");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [responsibilities, setResponsibilities] = useState<string[]>(initial?.responsibilities ?? [""]);
  const [requirements, setRequirements] = useState<string[]>(initial?.requirements ?? [""]);
  const [status, setStatus] = useState<ContentStatus>(initial?.status ?? "draft");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await adminSaveJob({
        data: {
          id: initial?.id,
          title,
          department,
          location,
          type,
          summary,
          responsibilities: responsibilities.filter((r) => r.trim() !== ""),
          requirements: requirements.filter((r) => r.trim() !== ""),
          status,
        },
      });
      navigate({ to: "/admin/career" });
    } catch {
      setError("Couldn't save the job listing. Please try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-2xl p-6 card-premium">
      <Field label="Title">
        <TextInput
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g. Senior Reconciliation Analyst"
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Department">
          <TextInput
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
            placeholder="e.g. Finance Operations"
          />
        </Field>
        <Field label="Location">
          <TextInput
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            placeholder="e.g. Remote / Jabalpur"
          />
        </Field>
      </div>
      <Field label="Type" hint="e.g. Full-time, Part-time, Contract">
        <div className="max-w-xs">
          <TextInput value={type} onChange={(e) => setType(e.target.value)} required placeholder="Full-time" />
        </div>
      </Field>
      <Field label="Summary" hint="Shown on the job listing card">
        <TextArea value={summary} onChange={(e) => setSummary(e.target.value)} required rows={2} />
      </Field>
      <Field label="Responsibilities" hint="One per line">
        <ListField
          items={responsibilities}
          onChange={setResponsibilities}
          placeholder="e.g. Manage daily reconciliation processes"
        />
      </Field>
      <Field label="Requirements" hint="One per line">
        <ListField items={requirements} onChange={setRequirements} placeholder="e.g. 3+ years of relevant experience" />
      </Field>
      <Field label="Status">
        <div className="max-w-xs">
          <StatusSelect value={status} onChange={setStatus} />
        </div>
      </Field>

      <SaveBar saving={saving} error={error} onCancel={() => navigate({ to: "/admin/career" })} />
    </form>
  );
}
