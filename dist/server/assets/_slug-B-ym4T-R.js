import { t as Route } from "./_slug-Cg_dJNod.js";
import { a as SiteHeader, i as SiteFooter } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
//#region src/routes/products/$slug.tsx?tsr-split=component
function ProductDetailPage() {
	const { product, all } = Route.useLoaderData();
	const related = all.filter((p) => p.slug !== product.slug).slice(0, 3);
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden border-b border-border/60",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-hero-radial" }),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mx-auto max-w-5xl px-6 py-16 md:py-20",
						children: [
							/* @__PURE__ */ jsxs(Link, {
								to: "/products",
								className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to products"]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "mt-6 inline-block w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow",
								children: product.category
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "mt-4 max-w-2xl font-display text-4xl font-extrabold leading-tight text-gradient md:text-5xl",
								children: product.name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
								children: product.description
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-5xl px-6",
					children: /* @__PURE__ */ jsxs("div", {
						className: "rounded-3xl p-8 card-premium md:p-12",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "font-display text-2xl font-bold text-foreground",
								children: "Key features"
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "mt-6 grid gap-4 sm:grid-cols-2",
								children: product.features.map((f) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-3 text-sm text-foreground/90",
									children: [/* @__PURE__ */ jsx(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-violet-glow" }), f]
								}, f))
							}),
							/* @__PURE__ */ jsxs(Link, {
								to: "/contact",
								className: "mt-10 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
								children: ["Request a demo ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "border-t border-border/60 bg-surface/30 py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-6",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "mb-8 font-display text-2xl font-bold text-foreground",
						children: "Other products"
					}), /* @__PURE__ */ jsx("div", {
						className: "grid gap-6 md:grid-cols-3",
						children: related.map((p) => /* @__PURE__ */ jsxs(Link, {
							to: "/products/$slug",
							params: { slug: p.slug },
							className: "rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow",
									children: p.category
								}),
								/* @__PURE__ */ jsx("h4", {
									className: "mt-4 text-base font-semibold text-foreground",
									children: p.name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: p.summary
								})
							]
						}, p.slug))
					})]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ProductDetailPage as component };
