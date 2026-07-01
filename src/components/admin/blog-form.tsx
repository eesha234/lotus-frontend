import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Field, ListField, SaveBar, StatusSelect, TextArea, TextInput } from "@/components/admin/admin-form";
import type { CmsBlogPost, ContentStatus } from "@/lib/cms-types";
import { adminSaveBlog } from "@/fns/cms";

export function BlogForm({ initial }: { initial?: CmsBlogPost }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [date, setDate] = useState(initial?.date ?? new Date().toISOString().slice(0, 10));
  const [readTime, setReadTime] = useState(initial?.readTime ?? "5 min read");
  const [content, setContent] = useState<string[]>(initial?.content ?? [""]);
  const [status, setStatus] = useState<ContentStatus>(initial?.status ?? "draft");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await adminSaveBlog({
        data: {
          id: initial?.id,
          title,
          category,
          excerpt,
          date,
          readTime,
          content: content.filter((c) => c.trim() !== ""),
          status,
        },
      });
      navigate({ to: "/admin/blogs" });
    } catch {
      setError("Couldn't save the post. Please try again.");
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
          placeholder="e.g. The future of managed reconciliation"
        />
      </Field>
      <Field label="Category">
        <TextInput value={category} onChange={(e) => setCategory(e.target.value)} required placeholder="e.g. Automation" />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Publish date">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
          />
        </Field>
        <Field label="Read time">
          <TextInput value={readTime} onChange={(e) => setReadTime(e.target.value)} required placeholder="5 min read" />
        </Field>
      </div>
      <Field label="Excerpt" hint="Shown on the blogs listing card">
        <TextArea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required rows={2} />
      </Field>
      <Field label="Content" hint="One paragraph per line">
        <ListField items={content} onChange={setContent} placeholder="Write a paragraph…" />
      </Field>
      <Field label="Status">
        <div className="max-w-xs">
          <StatusSelect value={status} onChange={setStatus} />
        </div>
      </Field>

      <SaveBar saving={saving} error={error} onCancel={() => navigate({ to: "/admin/blogs" })} />
    </form>
  );
}
