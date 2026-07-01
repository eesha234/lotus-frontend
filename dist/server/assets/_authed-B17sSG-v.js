import { t as Route } from "./_authed-BMVWnP8H.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, Briefcase, Mail, Newspaper, Package, Users, Wrench } from "lucide-react";
//#region src/routes/admin/_authed/index.tsx?tsr-split=component
var CARDS = [
	{
		key: "products",
		label: "Products",
		to: "/admin/products",
		icon: Package
	},
	{
		key: "services",
		label: "Services",
		to: "/admin/services",
		icon: Wrench
	},
	{
		key: "blogs",
		label: "Blogs",
		to: "/admin/blogs",
		icon: Newspaper
	},
	{
		key: "jobs",
		label: "Career",
		to: "/admin/career",
		icon: Briefcase
	}
];
function AdminDashboard() {
	const stats = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(AdminPageHeader, {
			title: "Dashboard",
			description: "Manage the content that powers the public Lotus Analytics site."
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: [
				CARDS.map(({ key, label, to, icon: Icon }) => {
					const data = stats[key];
					return /* @__PURE__ */ jsxs(Link, {
						to,
						className: "group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ jsx("div", {
									className: "grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10",
									children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-violet-glow" })
								}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" })]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 text-3xl font-bold text-foreground",
								children: data.total
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									label,
									" · ",
									data.published,
									" published"
								]
							})
						]
					}, key);
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/admin/career/candidates",
					className: "group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsx("div", {
								className: "grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10",
								children: /* @__PURE__ */ jsx(Users, { className: "h-5 w-5 text-violet-glow" })
							}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" })]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-3xl font-bold text-foreground",
							children: stats.candidates.total
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: [
								"Candidates · ",
								stats.candidates.new,
								" new"
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/admin/contact",
					className: "group rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsx("div", {
								className: "grid h-10 w-10 place-items-center rounded-lg border border-violet/40 bg-violet/10",
								children: /* @__PURE__ */ jsx(Mail, { className: "h-5 w-5 text-violet-glow" })
							}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" })]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-3xl font-bold text-foreground",
							children: stats.enquiries.total
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Contact enquiries"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-10 rounded-2xl border border-border/60 bg-surface/40 p-6",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-base font-semibold text-foreground",
				children: "Quick tips"
			}), /* @__PURE__ */ jsxs("ul", {
				className: "mt-3 space-y-2 text-sm text-muted-foreground",
				children: [
					/* @__PURE__ */ jsxs("li", { children: [
						"• Set an item to ",
						/* @__PURE__ */ jsx("span", {
							className: "text-foreground",
							children: "Draft"
						}),
						" to hide it from the public site without deleting it."
					] }),
					/* @__PURE__ */ jsx("li", { children: "• Slugs are generated automatically from the name/title — public URLs update when you rename an item." }),
					/* @__PURE__ */ jsx("li", { children: "• Content currently persists to local JSON files; connect a real database before going to production." })
				]
			})]
		})
	] });
}
//#endregion
export { AdminDashboard as component };
