import { o as testimonials, r as partners } from "./mock-data-DsGV5hod.js";
import { a as SiteHeader, i as SiteFooter, r as SectionLabel, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Quote } from "lucide-react";
//#region src/routes/testimonials.tsx?tsr-split=component
function TestimonialsGrid() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-24",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "grid gap-7 md:grid-cols-2",
				children: testimonials.map((t) => /* @__PURE__ */ jsxs("div", {
					className: "relative rounded-2xl p-7 card-premium",
					children: [
						/* @__PURE__ */ jsx(Quote, { className: "h-7 w-7 text-violet/40" }),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-4 text-sm leading-relaxed text-foreground/90",
							children: [
								"\"",
								t.quote,
								"\""
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-6 flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-full bg-gradient-to-br from-violet/30 to-violet-glow/20 ring-1 ring-violet/30" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-sm font-semibold text-foreground",
								children: t.name
							}), /* @__PURE__ */ jsxs("div", {
								className: "text-xs text-muted-foreground",
								children: [
									t.role,
									", ",
									t.company
								]
							})] })]
						})
					]
				}, t.name))
			})
		})
	});
}
function Partners() {
	return /* @__PURE__ */ jsx("section", {
		className: "border-y border-border/60 bg-surface/30 py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-10 text-center",
				children: [/* @__PURE__ */ jsx(SectionLabel, { children: "Trusted by" }), /* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-2xl font-bold text-foreground md:text-3xl",
					children: "Partners & clients"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6",
				children: partners.map((p) => /* @__PURE__ */ jsx("div", {
					className: "flex h-20 items-center justify-center rounded-xl border border-border bg-surface-elevated/60 px-4 text-center text-xs font-medium text-muted-foreground",
					children: p.name
				}, p.name))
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
					children: "Want to be our next success story?"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Let's talk about your operations and where automation could help."
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/contact",
					className: "mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
					children: ["Talk to our team ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		})
	});
}
function TestimonialsPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Testimonials & partners",
				title: "Trusted across industries",
				description: "Hear from the finance and operations teams who run on Lotus Analytics every day."
			}),
			/* @__PURE__ */ jsx(TestimonialsGrid, {}),
			/* @__PURE__ */ jsx(Partners, {}),
			/* @__PURE__ */ jsx(CTA, {}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { TestimonialsPage as component };
