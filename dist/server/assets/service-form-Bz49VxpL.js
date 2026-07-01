import { y as adminSaveService } from "./cms-CA7Co5WY.js";
import { a as TextArea, i as StatusSelect, n as ListField, o as TextInput, r as SaveBar, t as Field } from "./admin-form-v73gwthc.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/admin/service-form.tsx
function ServiceForm({ initial }) {
	const navigate = useNavigate();
	const [name, setName] = useState(initial?.name ?? "");
	const [summary, setSummary] = useState(initial?.summary ?? "");
	const [description, setDescription] = useState(initial?.description ?? "");
	const [deliverables, setDeliverables] = useState(initial?.deliverables ?? [""]);
	const [status, setStatus] = useState(initial?.status ?? "draft");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError(null);
		try {
			await adminSaveService({ data: {
				id: initial?.id,
				name,
				summary,
				description,
				deliverables: deliverables.filter((d) => d.trim() !== ""),
				status
			} });
			navigate({ to: "/admin/services" });
		} catch {
			setError("Couldn't save the service. Please try again.");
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
					placeholder: "e.g. RPA & Automation"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Summary",
				hint: "Shown on the services grid card",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: summary,
					onChange: (e) => setSummary(e.target.value),
					required: true,
					rows: 2
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Description",
				hint: "Shown on the service detail page",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: description,
					onChange: (e) => setDescription(e.target.value),
					required: true,
					rows: 4
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Deliverables",
				hint: "One per line",
				children: /* @__PURE__ */ jsx(ListField, {
					items: deliverables,
					onChange: setDeliverables,
					placeholder: "e.g. Bot design, build & deployment"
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
				onCancel: () => navigate({ to: "/admin/services" })
			})
		]
	});
}
//#endregion
export { ServiceForm as t };
