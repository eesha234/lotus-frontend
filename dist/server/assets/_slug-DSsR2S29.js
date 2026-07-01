import { t as Route } from "./_slug-kTmxD6pA.js";
import { a as SiteHeader, i as SiteFooter } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
//#region src/routes/blogs/$slug.tsx?tsr-split=component
function BlogDetailPage() {
	const { post, all } = Route.useLoaderData();
	const more = all.filter((b) => b.slug !== post.slug).slice(0, 3);
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsxs("article", {
				className: "relative overflow-hidden border-b border-border/60",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-hero-radial" }),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mx-auto max-w-3xl px-6 py-16 md:py-20",
						children: [
							/* @__PURE__ */ jsxs(Link, {
								to: "/blogs",
								className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to blogs"]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "mt-6 inline-block w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow",
								children: post.category
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "mt-4 font-display text-3xl font-extrabold leading-tight text-gradient md:text-4xl",
								children: post.title
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-5 flex items-center gap-4 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ jsx(Calendar, { className: "h-3.5 w-3.5" }),
										" ",
										post.date
									]
								}), /* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ jsx(Clock, { className: "h-3.5 w-3.5" }),
										" ",
										post.readTime
									]
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-3xl px-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "space-y-5 text-base leading-relaxed text-foreground/90",
						children: post.content.map((para, i) => /* @__PURE__ */ jsx("p", { children: para }, i))
					})
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "border-t border-border/60 bg-surface/30 py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-6",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "mb-8 font-display text-2xl font-bold text-foreground",
						children: "More articles"
					}), /* @__PURE__ */ jsx("div", {
						className: "grid gap-6 md:grid-cols-3",
						children: more.map((b) => /* @__PURE__ */ jsxs(Link, {
							to: "/blogs/$slug",
							params: { slug: b.slug },
							className: "rounded-2xl p-6 card-premium transition-transform hover:-translate-y-1",
							children: [/* @__PURE__ */ jsx("h4", {
								className: "text-base font-semibold text-foreground",
								children: b.title
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: b.excerpt
							})]
						}, b.slug))
					})]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { BlogDetailPage as component };
