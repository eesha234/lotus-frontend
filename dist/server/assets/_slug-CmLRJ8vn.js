import { t as Route } from "./_slug-DpE_47l9.js";
import { a as SiteHeader, i as SiteFooter } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, ArrowRight, Briefcase, Clock3, MapPin } from "lucide-react";
//#region src/routes/career/jobs/$slug.tsx?tsr-split=component
function JobDetailPage() {
	const job = Route.useLoaderData();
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
						className: "relative mx-auto max-w-4xl px-6 py-16 md:py-20",
						children: [
							/* @__PURE__ */ jsxs(Link, {
								to: "/career/jobs",
								className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to jobs"]
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight text-gradient md:text-4xl",
								children: job.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 max-w-2xl text-muted-foreground",
								children: job.summary
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsx(Briefcase, { className: "h-4 w-4" }),
											" ",
											job.department
										]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
											" ",
											job.location
										]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsx(Clock3, { className: "h-4 w-4" }),
											" ",
											job.type
										]
									})
								]
							}),
							/* @__PURE__ */ jsxs(Link, {
								to: "/career/apply",
								search: { role: job.title },
								className: "mt-8 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
								children: ["Apply for this role ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-4xl px-6",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid gap-8 md:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl p-6 card-premium",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-semibold text-foreground",
								children: "Responsibilities"
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-4 space-y-3",
								children: job.responsibilities.map((r) => /* @__PURE__ */ jsxs("li", {
									className: "text-sm leading-relaxed text-foreground/90",
									children: ["• ", r]
								}, r))
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl p-6 card-premium",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-semibold text-foreground",
								children: "Requirements"
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-4 space-y-3",
								children: job.requirements.map((r) => /* @__PURE__ */ jsxs("li", {
									className: "text-sm leading-relaxed text-foreground/90",
									children: ["• ", r]
								}, r))
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { JobDetailPage as component };
