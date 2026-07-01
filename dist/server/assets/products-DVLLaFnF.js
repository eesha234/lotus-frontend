import { i as adminDeleteProduct } from "./cms-CA7Co5WY.js";
import { t as Route } from "./products-DvunFDZn.js";
import { r as StatusBadge, t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Pencil, Plus, Trash2 } from "lucide-react";
//#region src/routes/admin/_authed/products/index.tsx?tsr-split=component
function AdminProductsList() {
	const products = Route.useLoaderData();
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [deletingId, setDeletingId] = useState(null);
	const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
	const handleDelete = async (id, name) => {
		if (!confirm(`Delete "${name}"? This can't be undone.`)) return;
		setDeletingId(id);
		try {
			await adminDeleteProduct({ data: id });
			await router.invalidate();
		} finally {
			setDeletingId(null);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Products",
			description: `${products.length} total`,
			action: /* @__PURE__ */ jsxs(Link, {
				to: "/admin/products/new",
				className: "inline-flex items-center gap-2 rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5",
				children: [/* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }), " New product"]
			})
		}),
		/* @__PURE__ */ jsx("input", {
			value: query,
			onChange: (e) => setQuery(e.target.value),
			placeholder: "Search products…",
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
							children: "Category"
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
					children: [filtered.map((p) => /* @__PURE__ */ jsxs("tr", {
						className: "transition-colors hover:bg-accent/40",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 font-medium text-foreground",
								children: p.name
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: p.category
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsx(StatusBadge, { status: p.status })
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: new Date(p.updatedAt).toLocaleDateString()
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex justify-end gap-2",
									children: [/* @__PURE__ */ jsx(Link, {
										to: "/admin/products/$id",
										params: { id: p.id },
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow",
										children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
									}), /* @__PURE__ */ jsx("button", {
										onClick: () => handleDelete(p.id, p.name),
										disabled: deletingId === p.id,
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive disabled:opacity-50",
										children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
									})]
								})
							})
						]
					}, p.id)), filtered.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 5,
						className: "px-5 py-10 text-center text-muted-foreground",
						children: "No products found."
					}) }) : null]
				})]
			})
		})
	] });
}
//#endregion
export { AdminProductsList as component };
