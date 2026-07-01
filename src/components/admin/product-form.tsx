import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Field, ListField, SaveBar, StatusSelect, TextArea, TextInput } from "@/components/admin/admin-form";
import type { CmsProduct, ContentStatus } from "@/lib/cms-types";
import { adminSaveProduct } from "@/fns/cms";

export function ProductForm({ initial }: { initial?: CmsProduct }) {
  const navigate = useNavigate();
  const [name, setName] = useState(initial?.name ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [features, setFeatures] = useState<string[]>(initial?.features ?? [""]);
  const [status, setStatus] = useState<ContentStatus>(initial?.status ?? "draft");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await adminSaveProduct({
        data: {
          id: initial?.id,
          name,
          category,
          summary,
          description,
          features: features.filter((f) => f.trim() !== ""),
          status,
        },
      });
      navigate({ to: "/admin/products" });
    } catch {
      setError("Couldn't save the product. Please try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-2xl p-6 card-premium">
      <Field label="Name">
        <TextInput value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. ReconEngine" />
      </Field>
      <Field label="Category">
        <TextInput
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          placeholder="e.g. Reconciliation"
        />
      </Field>
      <Field label="Summary" hint="Shown on the products grid card">
        <TextArea value={summary} onChange={(e) => setSummary(e.target.value)} required rows={2} />
      </Field>
      <Field label="Description" hint="Shown on the product detail page">
        <TextArea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} />
      </Field>
      <Field label="Features" hint="One per line">
        <ListField items={features} onChange={setFeatures} placeholder="e.g. Role-based access and audit trails" />
      </Field>
      <Field label="Status">
        <div className="max-w-xs">
          <StatusSelect value={status} onChange={setStatus} />
        </div>
      </Field>

      <SaveBar saving={saving} error={error} onCancel={() => navigate({ to: "/admin/products" })} />
    </form>
  );
}
