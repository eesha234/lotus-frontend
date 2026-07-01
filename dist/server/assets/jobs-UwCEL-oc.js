import { t as Route } from "./jobs-CgNo7sH8.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, ArrowRight, Briefcase, MapPin } from "lucide-react";
//#region src/routes/career/jobs/index.tsx?tsr-split=component
function JobsListPage() {
	const jobListings = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Career",
				title: "Open job listings",
				children: /* @__PURE__ */ jsxs(Link, {
					to: "/career",
					className: "mt-6 inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to career"]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-5xl px-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "grid gap-4",
						children: jobListings.map((j) => /* @__PURE__ */ jsxs(Link, {
							to: "/career/jobs/$slug",
							params: { slug: j.slug },
							className: "group flex flex-col gap-3 rounded-2xl p-6 card-premium transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h3", {
									className: "text-base font-semibold text-foreground",
									children: j.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: j.summary
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsx(Briefcase, { className: "h-3.5 w-3.5" }),
												" ",
												j.department
											]
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsx(MapPin, { className: "h-3.5 w-3.5" }),
												" ",
												j.location
											]
										}),
										/* @__PURE__ */ jsx("span", {
											className: "rounded-full border border-border px-2 py-0.5",
											children: j.type
										})
									]
								})
							] }), /* @__PURE__ */ jsxs("span", {
								className: "inline-flex w-fit shrink-0 items-center gap-1 text-sm font-medium text-violet-glow opacity-70 transition-opacity group-hover:opacity-100",
								children: ["View role ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
							})]
						}, j.slug))
					})
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { JobsListPage as component };
