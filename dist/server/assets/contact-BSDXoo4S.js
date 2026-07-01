import { t as Route } from "./contact-D_YOEa2T.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/contact/index.tsx?tsr-split=component
function AdminEnquiriesList() {
	const enquiries = Route.useLoaderData();
	const [query, setQuery] = useState("");
	const filtered = enquiries.filter((e) => e.name.toLowerCase().includes(query.toLowerCase()) || e.email.toLowerCase().includes(query.toLowerCase()) || e.company.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Contact enquiries",
			description: `${enquiries.length} messages received`
		}),
		/* @__PURE__ */ jsx("input", {
			value: query,
			onChange: (e) => setQuery(e.target.value),
			placeholder: "Search by name, email, or company…",
			className: "mb-5 w-full max-w-sm rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "space-y-4",
			children: [filtered.map((e) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-2xl p-5 card-premium",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "text-sm font-semibold text-foreground",
						children: e.name
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-xs text-muted-foreground",
						children: [
							e.email,
							e.company ? ` · ${e.company}` : "",
							e.phone ? ` · ${e.phone}` : ""
						]
					})] }), /* @__PURE__ */ jsx("span", {
						className: "text-xs text-muted-foreground",
						children: new Date(e.createdAt).toLocaleString()
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-sm leading-relaxed text-foreground/90",
					children: e.message
				})]
			}, e.id)), filtered.length === 0 ? /* @__PURE__ */ jsx("div", {
				className: "rounded-2xl border border-border/60 px-5 py-10 text-center text-muted-foreground",
				children: "No enquiries yet."
			}) : null]
		})
	] });
}
//#endregion
export { AdminEnquiriesList as component };
