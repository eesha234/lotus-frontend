import { _ as adminSaveJob } from "./cms-CA7Co5WY.js";
import { a as TextArea, i as StatusSelect, n as ListField, o as TextInput, r as SaveBar, t as Field } from "./admin-form-v73gwthc.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/admin/job-form.tsx
function JobForm({ initial }) {
	const navigate = useNavigate();
	const [title, setTitle] = useState(initial?.title ?? "");
	const [department, setDepartment] = useState(initial?.department ?? "");
	const [location, setLocation] = useState(initial?.location ?? "");
	const [type, setType] = useState(initial?.type ?? "Full-time");
	const [summary, setSummary] = useState(initial?.summary ?? "");
	const [responsibilities, setResponsibilities] = useState(initial?.responsibilities ?? [""]);
	const [requirements, setRequirements] = useState(initial?.requirements ?? [""]);
	const [status, setStatus] = useState(initial?.status ?? "draft");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError(null);
		try {
			await adminSaveJob({ data: {
				id: initial?.id,
				title,
				department,
				location,
				type,
				summary,
				responsibilities: responsibilities.filter((r) => r.trim() !== ""),
				requirements: requirements.filter((r) => r.trim() !== ""),
				status
			} });
			navigate({ to: "/admin/career" });
		} catch {
			setError("Couldn't save the job listing. Please try again.");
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
					placeholder: "e.g. Senior Reconciliation Analyst"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-4",
				children: [/* @__PURE__ */ jsx(Field, {
					label: "Department",
					children: /* @__PURE__ */ jsx(TextInput, {
						value: department,
						onChange: (e) => setDepartment(e.target.value),
						required: true,
						placeholder: "e.g. Finance Operations"
					})
				}), /* @__PURE__ */ jsx(Field, {
					label: "Location",
					children: /* @__PURE__ */ jsx(TextInput, {
						value: location,
						onChange: (e) => setLocation(e.target.value),
						required: true,
						placeholder: "e.g. Remote / Jabalpur"
					})
				})]
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Type",
				hint: "e.g. Full-time, Part-time, Contract",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-xs",
					children: /* @__PURE__ */ jsx(TextInput, {
						value: type,
						onChange: (e) => setType(e.target.value),
						required: true,
						placeholder: "Full-time"
					})
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Summary",
				hint: "Shown on the job listing card",
				children: /* @__PURE__ */ jsx(TextArea, {
					value: summary,
					onChange: (e) => setSummary(e.target.value),
					required: true,
					rows: 2
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Responsibilities",
				hint: "One per line",
				children: /* @__PURE__ */ jsx(ListField, {
					items: responsibilities,
					onChange: setResponsibilities,
					placeholder: "e.g. Manage daily reconciliation processes"
				})
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Requirements",
				hint: "One per line",
				children: /* @__PURE__ */ jsx(ListField, {
					items: requirements,
					onChange: setRequirements,
					placeholder: "e.g. 3+ years of relevant experience"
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
				onCancel: () => navigate({ to: "/admin/career" })
			})
		]
	});
}
//#endregion
export { JobForm as t };
