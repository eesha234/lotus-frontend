import { g as adminSaveBlog } from "./cms-CA7Co5WY.js";
import { a as TextArea, i as StatusSelect, n as ListField, o as TextInput, r as SaveBar, t as Field } from "./admin-form-v73gwthc.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/admin/blog-form.tsx
function BlogForm({ initial }) {
	const navigate = useNavigate();
	const [title, setTitle] = useState(initial?.title ?? "");
	const [category, setCategory] = useState(initial?.category ?? "");
	const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
	const [date, setDate] = useState(initial?.date ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [readTime, setReadTime] = useState(initial?.readTime ?? "5 min read");
	const [content, setContent] = useState(initial?.content ?? [""]);
	const [status, setStatus] = useState(initial?.status ?? "draft");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError(null);
		try {
			await adminSaveBlog({ data: {
				id: initial?.id,
				title,
				category,
				excerpt,
				date,
				readTime,
				content: content.filter((c) => c.trim() !== ""),
				status
			} });
			navigate({ to: "/admin/blogs" });
		} catch {
			setError("Couldn't save the post. Please try again.");
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: handleSubmit,
		className: "max-w-2xl space-y-5 rounded-2xl p-6 card-premium",
		children: [
			/* @__PURE__ */ jsx(Field, {
				label: "Title",
				children: /* @__PURE__ */ jsx(TextInput, {
					value: title,
					onChange: (e) => setTitle(e.target.value),
					required: true,
					placeholder: "e.g. The future of managed reconciliation"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Category",
				children: /* @__PURE__ */ jsx(TextInput, {
					value: category,
					onChange: (e) => setCategory(e.target.value),
					required: true,
					placeholder: "e.g. Automation"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-4",
				children: [/* @__PURE__ */ jsx(Field, {
					label: "Publish date",
					children: /* @__PURE__ */ jsx("input", {
						type: "date",
						value: date,
						onChange: (e) => setDate(e.target.value),
						required: true,
						className: "w-full rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
					})
				}), /* @__PURE__ */ jsx(Field, {
					label: "Read time",
					children: /* @__PURE__ */ jsx(TextInput, {
						value: readTime,
						onChange: (e) => setReadTime(e.target.value),
						required: true,
						placeholder: "5 min read"
					})
				})]
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Excerpt",
				hint: "Shown on the blogs listing card",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: excerpt,
					onChange: (e) => setExcerpt(e.target.value),
					required: true,
					rows: 2
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Content",
				hint: "One paragraph per line",
				children: /* @__PURE__ */ jsx(ListField, {
					items: content,
					onChange: setContent,
					placeholder: "Write a paragraph…"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Status",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-xs",
					children: /* @__PURE__ */ jsx(StatusSelect, {
						value: status,
						onChange: setStatus
					})
				})
			}),
			/* @__PURE__ */ jsx(SaveBar, {
				saving,
				error,
				onCancel: () => navigate({ to: "/admin/blogs" })
			})
		]
	});
}
//#endregion
export { BlogForm as t };
