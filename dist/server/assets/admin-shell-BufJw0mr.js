import { i as logoutAdmin } from "./auth-C5dgAugC.js";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Briefcase, LayoutDashboard, LogOut, Mail, Newspaper, Package, Users, Wrench } from "lucide-react";
//#region src/components/admin/admin-shell.tsx
var ADMIN_NAV = [
	{
		label: "Dashboard",
		to: "/admin",
		icon: LayoutDashboard,
		exact: true
	},
	{
		label: "Products",
		to: "/admin/products",
		icon: Package
	},
	{
		label: "Services",
		to: "/admin/services",
		icon: Wrench
	},
	{
		label: "Blogs",
		to: "/admin/blogs",
		icon: Newspaper
	},
	{
		label: "Career",
		to: "/admin/career",
		icon: Briefcase
	},
	{
		label: "Candidates",
		to: "/admin/career/candidates",
		icon: Users
	},
	{
		label: "Contact",
		to: "/admin/contact",
		icon: Mail
	}
];
function AdminShell({ children }) {
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const handleLogout = async () => {
		await logoutAdmin();
		navigate({ to: "/admin/login" });
	};
	return /* @__PURE__ */ jsx("div", {
		className: "min-h-screen bg-background",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-[1400px]",
			children: [/* @__PURE__ */ jsxs("aside", {
				className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-surface/60 px-4 py-6 md:flex",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2.5 px-2",
						children: [/* @__PURE__ */ jsx("div", {
							className: "grid h-9 w-9 place-items-center rounded-lg bg-white p-1.5",
							children: /* @__PURE__ */ jsx("img", {
								src: "/logo.png",
								alt: "Lotus Analytics",
								className: "h-full w-full object-contain"
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "font-display text-sm font-bold text-foreground",
							children: "Lotus Analytics"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-[11px] text-muted-foreground",
							children: "Admin CMS"
						})] })]
					}),
					/* @__PURE__ */ jsx("nav", {
						className: "mt-8 flex flex-1 flex-col gap-1",
						children: ADMIN_NAV.map((item) => {
							const isExact = "exact" in item && item.exact;
							const bestMatch = ADMIN_NAV.filter((n) => "exact" in n && n.exact ? pathname === n.to : pathname.startsWith(n.to)).reduce((best, n) => !best || n.to.length > best.to.length ? n : best, null);
							const active = isExact ? pathname === item.to : bestMatch?.to === item.to;
							const Icon = item.icon;
							return /* @__PURE__ */ jsxs(Link, {
								to: item.to,
								className: `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${active ? "bg-violet/15 font-medium text-violet-glow" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`,
								children: [/* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" }), item.label]
							}, item.to);
						})
					}),
					/* @__PURE__ */ jsxs("button", {
						onClick: handleLogout,
						className: "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
						children: [/* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4" }), "Log out"]
					})
				]
			}), /* @__PURE__ */ jsxs("main", {
				className: "min-w-0 flex-1 px-6 py-8 md:px-10",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between md:hidden",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-display text-sm font-bold text-foreground",
							children: "Lotus Admin"
						}), /* @__PURE__ */ jsx("button", {
							onClick: handleLogout,
							className: "text-xs text-muted-foreground underline",
							children: "Log out"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-4 flex gap-1 overflow-x-auto pb-4 md:hidden",
						children: ADMIN_NAV.map((item) => /* @__PURE__ */ jsx(Link, {
							to: item.to,
							className: "shrink-0 rounded-full border border-border/60 px-3 py-1.5 text-xs text-muted-foreground data-[status=active]:border-violet/40 data-[status=active]:text-violet-glow",
							children: item.label
						}, item.to))
					}),
					children
				]
			})]
		})
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ jsxs("span", {
		className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${status === "published" ? "border border-violet/40 bg-violet/10 text-violet-glow" : "border border-border bg-secondary text-muted-foreground"}`,
		children: [/* @__PURE__ */ jsx("span", { className: `h-1.5 w-1.5 rounded-full ${status === "published" ? "bg-violet-glow" : "bg-muted-foreground"}` }), status === "published" ? "Published" : "Draft"]
	});
}
function AdminPageHeader({ title, description, action }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-8 flex flex-wrap items-center justify-between gap-4",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-foreground",
			children: title
		}), description ? /* @__PURE__ */ jsx("p", {
			className: "mt-1 text-sm text-muted-foreground",
			children: description
		}) : null] }), action]
	});
}
//#endregion
export { AdminShell as n, StatusBadge as r, AdminPageHeader as t };
