import { r as adminDeleteJob } from "./cms-CA7Co5WY.js";
import { t as Route } from "./career-DwZ4_TEJ.js";
import { r as StatusBadge, t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Pencil, Plus, Trash2 } from "lucide-react";
//#region src/routes/admin/_authed/career/index.tsx?tsr-split=component
function AdminJobsList() {
	const jobs = Route.useLoaderData();
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [deletingId, setDeletingId] = useState(null);
	const filtered = jobs.filter((j) => j.title.toLowerCase().includes(query.toLowerCase()));
	const handleDelete = async (id, title) => {
		if (!confirm(`Delete "${title}"? This can't be undone.`)) return;
		setDeletingId(id);
		try {
			await adminDeleteJob({ data: id });
			await router.invalidate();
		} finally {
			setDeletingId(null);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Career",
			description: `${jobs.length} total`,
			action: /* @__PURE__ */ jsxs(Link, {
				to: "/admin/career/new",
				className: "inline-flex items-center gap-2 rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5",
				children: [/* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }), " New job listing"]
			})
		}),
		/* @__PURE__ */ jsx("input", {
			value: query,
			onChange: (e) => setQuery(e.target.value),
			placeholder: "Search jobs…",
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
							children: "Title"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Department"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Location"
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
					children: [filtered.map((j) => /* @__PURE__ */ jsxs("tr", {
						className: "transition-colors hover:bg-accent/40",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 font-medium text-foreground",
								children: j.title
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: j.department
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: j.location
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsx(StatusBadge, { status: j.status })
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: new Date(j.updatedAt).toLocaleDateString()
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex justify-end gap-2",
									children: [/* @__PURE__ */ jsx(Link, {
										to: "/admin/career/$id",
										params: { id: j.id },
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow",
										children: /* @__PURE__ */ jsx(Pencil, { className: "h-3.5 w-3.5" })
									}), /* @__PURE__ */ jsx("button", {
										onClick: () => handleDelete(j.id, j.title),
										disabled: deletingId === j.id,
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive disabled:opacity-50",
										children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
									})]
								})
							})
						]
					}, j.id)), filtered.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 6,
						className: "px-5 py-10 text-center text-muted-foreground",
						children: "No job listings found."
					}) }) : null]
				})]
			})
		})
	] });
}
//#endregion
export { AdminJobsList as component };
