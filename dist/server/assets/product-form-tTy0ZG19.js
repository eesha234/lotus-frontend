import { v as adminSaveProduct } from "./cms-CA7Co5WY.js";
import { a as TextArea, i as StatusSelect, n as ListField, o as TextInput, r as SaveBar, t as Field } from "./admin-form-v73gwthc.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/admin/product-form.tsx
function ProductForm({ initial }) {
	const navigate = useNavigate();
	const [name, setName] = useState(initial?.name ?? "");
	const [category, setCategory] = useState(initial?.category ?? "");
	const [summary, setSummary] = useState(initial?.summary ?? "");
	const [description, setDescription] = useState(initial?.description ?? "");
	const [features, setFeatures] = useState(initial?.features ?? [""]);
	const [status, setStatus] = useState(initial?.status ?? "draft");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError(null);
		try {
			await adminSaveProduct({ data: {
				id: initial?.id,
				name,
				category,
				summary,
				description,
				features: features.filter((f) => f.trim() !== ""),
				status
			} });
			navigate({ to: "/admin/products" });
		} catch {
			setError("Couldn't save the product. Please try again.");
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: handleSubmit,
		className: "max-w-2xl space-y-5 rounded-2xl p-6 card-premium",
		children: [
			/* @__PURE__ */ jsx(Field, {
				label: "Name",
				children: /* @__PURE__ */ jsx(TextInput, {
					value: name,
					onChange: (e) => setName(e.target.value),
					required: true,
					placeholder: "e.g. ReconEngine"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Category",
				children: /* @__PURE__ */ jsx(TextInput, {
					value: category,
					onChange: (e) => setCategory(e.target.value),
					required: true,
					placeholder: "e.g. Reconciliation"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Summary",
				hint: "Shown on the products grid card",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: summary,
					onChange: (e) => setSummary(e.target.value),
					required: true,
					rows: 2
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Description",
				hint: "Shown on the product detail page",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: description,
					onChange: (e) => setDescription(e.target.value),
					required: true,
					rows: 4
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Features",
				hint: "One per line",
				children: /* @__PURE__ */ jsx(ListField, {
					items: features,
					onChange: setFeatures,
					placeholder: "e.g. Role-based access and audit trails"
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
				onCancel: () => navigate({ to: "/admin/products" })
			})
		]
	});
}
//#endregion
export { ProductForm as t };
