import { t as Route } from "./blogs-BEb36tHd.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Calendar, ChevronRight, Clock } from "lucide-react";
//#region src/routes/blogs/index.tsx?tsr-split=component
function BlogsPage() {
	const blogPosts = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Blogs",
				title: "Insights on reporting, reconciliation & automation",
				description: "Perspectives from our team on running modern finance and operations."
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-24",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-7xl px-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "grid gap-7 md:grid-cols-2 lg:grid-cols-3",
						children: blogPosts.map((b) => /* @__PURE__ */ jsxs(Link, {
							to: "/blogs/$slug",
							params: { slug: b.slug },
							className: "group flex flex-col rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[11px] font-medium text-violet-glow",
									children: b.category
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-4 text-lg font-semibold leading-snug text-foreground",
									children: b.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 flex-1 text-sm leading-relaxed text-muted-foreground",
									children: b.excerpt
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-5 flex items-center gap-4 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ jsx(Calendar, { className: "h-3.5 w-3.5" }),
											" ",
											b.date
										]
									}), /* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ jsx(Clock, { className: "h-3.5 w-3.5" }),
											" ",
											b.readTime
										]
									})]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "mt-4 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100",
									children: ["Read article ", /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" })]
								})
							]
						}, b.slug))
					})
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { BlogsPage as component };
