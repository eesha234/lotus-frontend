import { a as SiteHeader, i as SiteFooter, r as SectionLabel, t as PageHero } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Check, Clock, Eye, Heart, Settings2, ShieldCheck, Target, Wallet } from "lucide-react";
//#region src/routes/about.tsx?tsr-split=component
function Mission() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-24",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 md:grid-cols-3",
				children: [
					{
						icon: Target,
						title: "Mission",
						desc: "Help operations and finance teams run on clean data and reliable automation — without the overhead of building it in-house."
					},
					{
						icon: Eye,
						title: "Vision",
						desc: "To be the managed solutions layer that modern operations teams build on, across every industry we serve."
					},
					{
						icon: Heart,
						title: "Values",
						desc: "Transparency, ownership, and genuine partnership — we measure success by our clients' operational outcomes."
					}
				].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl p-6 card-premium",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40",
							children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-violet-glow" })
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "text-lg font-semibold text-foreground",
							children: title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: desc
						})
					]
				}, title))
			})
		})
	});
}
function Story() {
	return /* @__PURE__ */ jsx("section", {
		className: "border-y border-border/60 bg-surface/30 py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx(SectionLabel, { children: "Our story" }),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-3xl font-bold text-gradient md:text-4xl",
					children: "Built by operators, for operators"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-5 text-muted-foreground leading-relaxed",
					children: "We started small, solving reconciliation headaches for a handful of finance teams. Those same problems kept showing up — so we built Centraverse to solve them at scale."
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-4 text-muted-foreground leading-relaxed",
					children: "Today we support businesses across retail, manufacturing, logistics, healthcare, and more."
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/contact",
					className: "mt-7 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
					children: ["Talk to our team ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
				})
			] }), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 gap-4",
				children: [
					{
						v: "2018",
						k: "Founded"
					},
					{
						v: "120+",
						k: "Clients served"
					},
					{
						v: "8",
						k: "Industries"
					},
					{
						v: "99.98%",
						k: "Managed uptime"
					}
				].map((s) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-xl border border-border bg-surface-elevated/60 p-6 text-center",
					children: [/* @__PURE__ */ jsx("div", {
						className: "font-display text-3xl font-bold text-gradient-violet",
						children: s.v
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-1 text-xs uppercase tracking-wider text-muted-foreground",
						children: s.k
					})]
				}, s.k))
			})]
		})
	});
}
function WhyUs() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mx-auto mb-14 max-w-2xl text-center",
				children: [/* @__PURE__ */ jsx(SectionLabel, { children: "Why Lotus Analytics" }), /* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-3xl font-bold text-gradient md:text-4xl",
					children: "What sets us apart"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						icon: Wallet,
						label: "Affordable & Transparent Pricing"
					},
					{
						icon: Clock,
						label: "24/7 Support"
					},
					{
						icon: Settings2,
						label: "Customizable Solutions"
					},
					{
						icon: ShieldCheck,
						label: "Industry Expertise"
					}
				].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-start gap-3 rounded-2xl p-6 card-premium",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40",
						children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-violet-glow" })
					}), /* @__PURE__ */ jsx("span", {
						className: "text-sm font-medium text-foreground",
						children: label
					})]
				}, label))
			})]
		})
	});
}
function Leadership() {
	return /* @__PURE__ */ jsx("section", {
		className: "border-t border-border/60 bg-surface/30 py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-14 flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-display text-3xl font-bold text-foreground",
					children: "Leadership"
				}), /* @__PURE__ */ jsx("span", {
					className: "text-sm text-muted-foreground",
					children: "The people steering Lotus Analytics"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						name: "Arjun Kapoor",
						role: "Founder & CEO"
					},
					{
						name: "Sara Iyer",
						role: "Head of Operations"
					},
					{
						name: "Vikram Shah",
						role: "Head of Engineering"
					},
					{
						name: "Meera Joshi",
						role: "Head of Client Success"
					}
				].map((m) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl p-6 text-center card-premium",
					children: [
						/* @__PURE__ */ jsx("div", { className: "mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-violet/30 to-violet-glow/20 ring-1 ring-violet/30" }),
						/* @__PURE__ */ jsx("h4", {
							className: "mt-4 text-sm font-semibold text-foreground",
							children: m.name
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: m.role
						})
					]
				}, m.name))
			})]
		})
	});
}
function AboutPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "About company",
				title: "Evolution is in our DNA.",
				description: "Lotus Analytics is a managed solutions and business technology company — we help operations and finance teams run on clean data, automated workflows, and a single source of truth.",
				children: /* @__PURE__ */ jsx("ul", {
					className: "mt-6 flex flex-wrap gap-x-8 gap-y-2",
					children: [
						"Reporting",
						"Reconciliation",
						"Automation",
						"Custom development"
					].map((i) => /* @__PURE__ */ jsxs("li", {
						className: "flex items-center gap-2 text-sm text-foreground/90",
						children: [
							/* @__PURE__ */ jsx(Check, { className: "h-4 w-4 text-violet-glow" }),
							" ",
							i
						]
					}, i))
				})
			}),
			/* @__PURE__ */ jsx(Mission, {}),
			/* @__PURE__ */ jsx(Story, {}),
			/* @__PURE__ */ jsx(WhyUs, {}),
			/* @__PURE__ */ jsx(Leadership, {}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { AboutPage as component };
