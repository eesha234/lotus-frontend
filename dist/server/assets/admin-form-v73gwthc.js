import { jsx, jsxs } from "react/jsx-runtime";
import { Plus, X } from "lucide-react";
//#region src/components/admin/admin-form.tsx
function Field({ label, hint, children }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "text-sm font-medium text-foreground",
				children: label
			}),
			hint ? /* @__PURE__ */ jsx("span", {
				className: "ml-2 text-xs text-muted-foreground",
				children: hint
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: "mt-1.5",
				children
			})
		]
	});
}
var inputClass = "w-full rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-violet/50 focus:ring-1 focus:ring-violet/30";
function TextInput(props) {
	return /* @__PURE__ */ jsx("input", {
		...props,
		className: inputClass
	});
}
function TextArea(props) {
	return /* @__PURE__ */ jsx("textarea", {
		...props,
		className: `${inputClass} min-h-24 resize-y`
	});
}
function StatusSelect({ value, onChange }) {
	return /* @__PURE__ */ jsxs("select", {
		value,
		onChange: (e) => onChange(e.target.value),
		className: inputClass,
		children: [/* @__PURE__ */ jsx("option", {
			value: "published",
			children: "Published"
		}), /* @__PURE__ */ jsx("option", {
			value: "draft",
			children: "Draft"
		})]
	});
}
/** Editable list of strings (features / deliverables / content paragraphs). */
function ListField({ items, onChange, placeholder }) {
	const update = (i, value) => {
		const next = [...items];
		next[i] = value;
		onChange(next);
	};
	const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
	const add = () => onChange([...items, ""]);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-2",
		children: [items.map((item, i) => /* @__PURE__ */ jsxs("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ jsx("input", {
				value: item,
				onChange: (e) => update(i, e.target.value),
				placeholder,
				className: inputClass
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => remove(i),
				className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive",
				children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
			})]
		}, i)), /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: add,
			className: "flex items-center gap-1.5 text-xs font-medium text-violet-glow hover:underline",
			children: [/* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" }), " Add item"]
		})]
	});
}
function SaveBar({ saving, error, onCancel, submitLabel = "Save" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mt-8 flex items-center gap-3 border-t border-border/60 pt-6",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "submit",
				disabled: saving,
				className: "inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0",
				children: saving ? "Saving…" : submitLabel
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onCancel,
				className: "rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent",
				children: "Cancel"
			}),
			error ? /* @__PURE__ */ jsx("span", {
				className: "text-sm text-destructive",
				children: error
			}) : null
		]
	});
}
//#endregion
export { TextArea as a, StatusSelect as i, ListField as n, TextInput as o, SaveBar as r, Field as t };
