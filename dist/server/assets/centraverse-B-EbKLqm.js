import { a as SiteHeader, i as SiteFooter, r as SectionLabel } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Check } from "lucide-react";
//#region src/routes/centraverse.tsx?tsr-split=component
function Hero() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden border-b border-border/60",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-hero-radial" }),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto max-w-7xl px-6 py-20 md:py-28",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow",
						children: "Flagship platform"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-gradient md:text-6xl",
						children: "Centraverse"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
						children: "Our flagship reporting, reconciliation, and asset tracking platform — a single operational fabric that unifies finance and operations data into one governed, real-time source of truth."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsxs(Link, {
							to: "/contact",
							className: "inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
							children: ["Request a walkthrough ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ jsx(Link, {
							to: "/products",
							className: "inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-elevated",
							children: "See all products"
						})]
					})
				]
			})
		]
	});
}
function Stats() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-20",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						k: "Reconciled",
						v: "$1.24B",
						s: "monthly volume"
					},
					{
						k: "Automations",
						v: "320+",
						s: "production bots"
					},
					{
						k: "Reports",
						v: "4,800",
						s: "delivered / mo"
					},
					{
						k: "Uptime",
						v: "99.98%",
						s: "managed ops"
					}
				].map((m) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl border border-border bg-surface-elevated/60 p-6",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "text-xs uppercase tracking-wider text-muted-foreground",
							children: m.k
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-2 font-display text-3xl font-bold text-gradient-violet",
							children: m.v
						}),
						/* @__PURE__ */ jsx("div", {
							className: "text-xs text-muted-foreground",
							children: m.s
						})
					]
				}, m.k))
			})
		})
	});
}
function Modules() {
	return /* @__PURE__ */ jsx("section", {
		className: "border-y border-border/60 bg-surface/30 py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mx-auto mb-16 max-w-2xl text-center",
				children: [/* @__PURE__ */ jsx(SectionLabel, { children: "Platform modules" }), /* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-3xl font-bold text-gradient md:text-4xl",
					children: "One platform, three operational pillars"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-7 md:grid-cols-3",
				children: [
					{
						title: "Unified Reporting",
						desc: "A single governed view across finance, ops, and supply chain — fed by real-time pipelines from your existing systems.",
						points: [
							"Drag-and-drop dashboards",
							"Scheduled report delivery",
							"Role-based access"
						]
					},
					{
						title: "Reconciliation Engine",
						desc: "Built-in reconciliation and exception workflows for high-volume transaction streams across banks and ledgers.",
						points: [
							"Rule-based & ML-assisted matching",
							"Exception approvals",
							"Full audit trails"
						]
					},
					{
						title: "Embedded Automation",
						desc: "Workflow automation embedded directly in the platform, with monitoring and audit trails built in from day one.",
						points: [
							"Visual workflow builder",
							"Bot health monitoring",
							"Version-controlled automations"
						]
					}
				].map((m) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl p-6 card-premium",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "text-lg font-semibold text-foreground",
							children: m.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: m.desc
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "mt-5 space-y-2",
							children: m.points.map((p) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-start gap-2 text-sm text-foreground/90",
								children: [/* @__PURE__ */ jsx(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-violet-glow" }), p]
							}, p))
						})
					]
				}, m.title))
			})]
		})
	});
}
function CTA() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-20",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-5xl px-6",
			children: /* @__PURE__ */ jsxs("div", {
				className: "relative overflow-hidden rounded-3xl border border-violet/40 bg-gradient-to-br from-violet/20 via-surface to-surface p-10 text-center md:p-14",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-hero-radial opacity-60" }),
					/* @__PURE__ */ jsx("h3", {
						className: "font-display text-3xl font-bold text-gradient md:text-4xl",
						children: "See Centraverse in action"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-3 max-w-xl text-muted-foreground",
						children: "Book a walkthrough tailored to your reporting, reconciliation, and automation needs."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/contact",
						className: "mt-7 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
						children: ["Book a walkthrough ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
					})
				]
			})
		})
	});
}
function CentraversePage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(Hero, {}),
			/* @__PURE__ */ jsx(Stats, {}),
			/* @__PURE__ */ jsx(Modules, {}),
			/* @__PURE__ */ jsx(CTA, {}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { CentraversePage as component };
