import { a as adminDeleteService } from "./cms-CA7Co5WY.js";
import { t as Route } from "./services-Cj9E4GXF.js";
import { r as StatusBadge, t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Pencil, Plus, Trash2 } from "lucide-react";
//#region src/routes/admin/_authed/services/index.tsx?tsr-split=component
function AdminServicesList() {
	const services = Route.useLoaderData();
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [deletingId, setDeletingId] = useState(null);
	const filtered = services.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
	const handleDelete = async (id, name) => {
		if (!confirm(`Delete "${name}"? This can't be undone.`)) return;
		setDeletingId(id);
		try {
			await adminDeleteService({ data: id });
			await router.invalidate();
		} finally {
			setDeletingId(null);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Services",
			description: `${services.length} total`,
			action: /* @__PURE__ */ jsxs(Link, {
				to: "/admin/services/new",
				className: "inline-flex items-center gap-2 rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5",
				children: [/* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }), " New service"]
			})
		}),
		/* @__PURE__ */ jsx("input", {
			value: query,
			onChange: (e) => setQuery(e.target.value),
			placeholder: "Search services…",
			className: "mb-5 w-full max-w-sm rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
		}),
		/* @__PURE__ */ jsx("div", {
			className: "overflow-hidden rounded-2xl border border-border/60",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-left text-sm",
				children: [/* @__PURE__ */ jsx("thead", {
					className: "bg-surface/60 text-xs uppercase tracking-wide text-muted-foreground",
					children: /* @__PURE__ */ jsxs("tr", { children: [
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Name"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Status"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Updated"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium text-right",
							children: "Actions"
						})
					] })
				}), /* @__PURE__ */ jsxs("tbody", {
					className: "divide-y divide-border/60",
					children: [filtered.map((s) => /* @__PURE__ */ jsxs("tr", {
						className: "transition-colors hover:bg-accent/40",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 font-medium text-foreground",
								children: s.name
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsx(StatusBadge, { status: s.status })
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: new Date(s.updatedAt).toLocaleDateString()
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex justify-end gap-2",
									children: [/* @__PURE__ */ jsx(Link, {
										to: "/admin/services/$id",
										params: { id: s.id },
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow",
										children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
									}), /* @__PURE__ */ jsx("button", {
										onClick: () => handleDelete(s.id, s.name),
										disabled: deletingId === s.id,
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive disabled:opacity-50",
										children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
									})]
								})
							})
						]
					}, s.id)), filtered.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 4,
						className: "px-5 py-10 text-center text-muted-foreground",
						children: "No services found."
					}) }) : null]
				})]
			})
		})
	] });
}
//#endregion
export { AdminServicesList as component };
