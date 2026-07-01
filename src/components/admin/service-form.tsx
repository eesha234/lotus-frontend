import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Field, ListField, SaveBar, StatusSelect, TextArea, TextInput } from "@/components/admin/admin-form";
import type { CmsService, ContentStatus } from "@/lib/cms-types";
import { adminSaveService } from "@/fns/cms";

export function ServiceForm({ initial }: { initial?: CmsService }) {
  const navigate = useNavigate();
  const [name, setName] = useState(initial?.name ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [deliverables, setDeliverables] = useState<string[]>(initial?.deliverables ?? [""]);
  const [status, setStatus] = useState<ContentStatus>(initial?.status ?? "draft");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await adminSaveService({
        data: {
          id: initial?.id,
          name,
          summary,
          description,
          deliverables: deliverables.filter((d) => d.trim() !== ""),
          status,
        },
      });
      navigate({ to: "/admin/services" });
    } catch {
      setError("Couldn't save the service. Please try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-2xl p-6 card-premium">
      <Field label="Name">
        <TextInput
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="e.g. RPA & Automation"
        />
      </Field>
      <Field label="Summary" hint="Shown on the services grid card">
        <TextArea value={summary} onChange={(e) => setSummary(e.target.value)} required rows={2} />
      </Field>
      <Field label="Description" hint="Shown on the service detail page">
        <TextArea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} />
      </Field>
      <Field label="Deliverables" hint="One per line">
        <ListField items={deliverables} onChange={setDeliverables} placeholder="e.g. Bot design, build & deployment" />
      </Field>
      <Field label="Status">
        <div className="max-w-xs">
          <StatusSelect value={status} onChange={setStatus} />
        </div>
      </Field>

      <SaveBar saving={saving} error={error} onCancel={() => navigate({ to: "/admin/services" })} />
    </form>
  );
}
