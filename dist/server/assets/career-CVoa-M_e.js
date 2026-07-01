import { t as Route } from "./career-BD1NuMCP.js";
import { a as SiteHeader, i as SiteFooter, r as SectionLabel, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Coffee, Heart, TrendingUp, Users } from "lucide-react";
//#region src/routes/career/index.tsx?tsr-split=component
function Perks() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mx-auto mb-14 max-w-2xl text-center",
				children: [/* @__PURE__ */ jsx(SectionLabel, { children: "Life at Lotus" }), /* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-3xl font-bold text-gradient md:text-4xl",
					children: "Why people stay"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						icon: Heart,
						title: "Health & wellness",
						desc: "Comprehensive health coverage for you and your family."
					},
					{
						icon: TrendingUp,
						title: "Growth & learning",
						desc: "Dedicated budget for courses, certifications, and conferences."
					},
					{
						icon: Users,
						title: "Remote-friendly",
						desc: "Flexible remote and hybrid options across most roles."
					},
					{
						icon: Coffee,
						title: "Real work-life balance",
						desc: "We mean it — sustainable pace, not burnout culture."
					}
				].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl p-6 card-premium",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40",
							children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-violet-glow" })
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "text-base font-semibold text-foreground",
							children: title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: desc
						})
					]
				}, title))
			})]
		})
	});
}
function OpenRoles({ jobListings }) {
	return /* @__PURE__ */ jsx("section", {
		className: "border-y border-border/60 bg-surface/30 py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-12 flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionLabel, { children: "Open roles" }), /* @__PURE__ */ jsxs("h2", {
					className: "mt-3 font-display text-3xl font-bold text-foreground",
					children: [jobListings.length, " open positions"]
				})] }), /* @__PURE__ */ jsxs(Link, {
					to: "/career/jobs",
					className: "inline-flex items-center gap-2 text-sm font-medium text-violet-glow hover:text-violet",
					children: ["View all jobs ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-4",
				children: jobListings.slice(0, 3).map((j) => /* @__PURE__ */ jsxs(Link, {
					to: "/career/jobs/$slug",
					params: { slug: j.slug },
					className: "flex flex-col gap-2 rounded-xl border border-border bg-surface-elevated/60 p-5 transition-colors hover:border-violet/40 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
						className: "text-sm font-semibold text-foreground",
						children: j.title
					}), /* @__PURE__ */ jsxs("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							j.department,
							" · ",
							j.location,
							" · ",
							j.type
						]
					})] }), /* @__PURE__ */ jsxs("span", {
						className: "inline-flex w-fit items-center gap-1 text-xs font-medium text-violet-glow",
						children: ["View role ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
					})]
				}, j.slug))
			})]
		})
	});
}
function CTA() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-5xl px-6 text-center",
			children: [
				/* @__PURE__ */ jsx("h3", {
					className: "font-display text-2xl font-bold text-foreground",
					children: "Don't see the right role?"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "We're always open to meeting great people. Send us your application anyway."
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/career/apply",
					className: "mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
					children: ["Submit a general application ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		})
	});
}
function CareerPage() {
	const jobListings = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Career",
				title: "Build the future of managed operations",
				description: "We're a team of operators, engineers, and analysts solving real operational problems for businesses across industries."
			}),
			/* @__PURE__ */ jsx(Perks, {}),
			/* @__PURE__ */ jsx(OpenRoles, { jobListings }),
			/* @__PURE__ */ jsx(CTA, {}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { CareerPage as component };
