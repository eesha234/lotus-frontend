import { t as Route } from "./products-C4Fxr_0B.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, ChevronRight } from "lucide-react";
//#region src/routes/products/index.tsx?tsr-split=component
function ProductsPage() {
	const products = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Products",
				title: "Platforms built for modern operations",
				description: "A managed solutions stack covering reporting, reconciliation, automation, and analytics — designed to plug directly into how your business runs."
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-24",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-7xl px-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "grid gap-8 md:grid-cols-2 lg:grid-cols-3",
						children: products.map((p) => /* @__PURE__ */ jsxs(Link, {
							to: "/products/$slug",
							params: { slug: p.slug },
							className: "group relative flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow",
									children: p.category
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-4 text-lg font-semibold text-foreground",
									children: p.name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 flex-1 text-sm leading-relaxed text-muted-foreground",
									children: p.summary
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100",
									children: ["View product details ", /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" })]
								})
							]
						}, p.slug))
					})
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "border-t border-border/60 py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-5xl px-6 text-center",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-display text-2xl font-bold text-foreground",
							children: "Not sure which product fits?"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Tell us about your operations and we'll recommend the right combination."
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/contact",
							className: "mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
							children: ["Talk to our team ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ProductsPage as component };
