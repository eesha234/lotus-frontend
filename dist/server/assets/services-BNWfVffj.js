import { t as Route } from "./services-fJCoZQB6.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronRight } from "lucide-react";
//#region src/routes/services/index.tsx?tsr-split=component
function ServicesPage() {
	const services = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Services",
				title: "Managed services for finance and operations",
				description: "From day-to-day finance support to automation and consulting — our team plugs in as an extension of yours."
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-24",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-7xl px-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "grid gap-8 md:grid-cols-2 lg:grid-cols-3",
						children: services.map((s) => /* @__PURE__ */ jsxs(Link, {
							to: "/services/$slug",
							params: { slug: s.slug },
							className: "group relative flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "text-lg font-semibold text-foreground",
									children: s.name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 flex-1 text-sm leading-relaxed text-muted-foreground",
									children: s.summary
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100",
									children: ["View service details ", /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" })]
								})
							]
						}, s.slug))
					})
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ServicesPage as component };
