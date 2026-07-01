import { b as adminSetCandidateStatus } from "./cms-CA7Co5WY.js";
import { t as Route } from "./candidates-BfNeLuFM.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/career/candidates.tsx?tsr-split=component
function CandidateStatusBadge({ status }) {
	return /* @__PURE__ */ jsxs("span", {
		className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${status === "new" ? "border border-violet/40 bg-violet/10 text-violet-glow" : "border border-border bg-secondary text-muted-foreground"}`,
		children: [/* @__PURE__ */ jsx("span", { className: `h-1.5 w-1.5 rounded-full ${status === "new" ? "bg-violet-glow" : "bg-muted-foreground"}` }), status === "new" ? "New" : "Reviewed"]
	});
}
function AdminCandidatesList() {
	const candidates = Route.useLoaderData();
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [updatingId, setUpdatingId] = useState(null);
	const filtered = candidates.filter((c) => c.fullName.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase()) || c.role.toLowerCase().includes(query.toLowerCase()));
	const toggleStatus = async (id, current) => {
		setUpdatingId(id);
		try {
			await adminSetCandidateStatus({ data: {
				id,
				status: current === "new" ? "reviewed" : "new"
			} });
			await router.invalidate();
		} finally {
			setUpdatingId(null);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Candidates",
			description: `${candidates.length} applications received`
		}),
		/* @__PURE__ */ jsx("input", {
			value: query,
			onChange: (e) => setQuery(e.target.value),
			placeholder: "Search by name, email, or role…",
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
							children: "Email"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Role applied for"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Resume"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Date"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium",
							children: "Status"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-5 py-3 font-medium text-right",
							children: "Actions"
						})
					] })
				}), /* @__PURE__ */ jsxs("tbody", {
					className: "divide-y divide-border/60",
					children: [filtered.map((c) => /* @__PURE__ */ jsxs("tr", {
						className: "align-top transition-colors hover:bg-accent/40",
						children: [
							/* @__PURE__ */ jsxs("td", {
								className: "px-5 py-4 font-medium text-foreground",
								children: [c.fullName, c.phone ? /* @__PURE__ */ jsx("div", {
									className: "mt-0.5 text-xs font-normal text-muted-foreground",
									children: c.phone
								}) : null]
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: c.email
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: c.role || "General application"
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: c.resumeFileName ?? "—"
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4 text-muted-foreground",
								children: new Date(c.createdAt).toLocaleDateString()
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsx(CandidateStatusBadge, { status: c.status })
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ jsx("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ jsxs("button", {
										onClick: () => toggleStatus(c.id, c.status),
										disabled: updatingId === c.id,
										className: "rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-violet/40 hover:text-violet-glow disabled:opacity-50",
										children: ["Mark ", c.status === "new" ? "reviewed" : "new"]
									})
								})
							})
						]
					}, c.id)), filtered.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 7,
						className: "px-5 py-10 text-center text-muted-foreground",
						children: "No applications yet."
					}) }) : null]
				})]
			})
		})
	] });
}
//#endregion
export { AdminCandidatesList as component };
