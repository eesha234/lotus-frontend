import { a as SiteHeader, i as SiteFooter, n as PetalMark } from "./site-layout-D7hm54I6.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, BarChart3, Bot, Check, ChevronRight, Clock, LineChart, Settings2, ShieldCheck, Wallet } from "lucide-react";
//#region src/routes/index.tsx?tsr-split=component
function DashboardMockup() {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 560 480",
		className: "h-full w-full",
		xmlns: "http://www.w3.org/2000/svg",
		fontFamily: "ui-sans-serif, system-ui, sans-serif",
		children: [
			/* @__PURE__ */ jsx("rect", {
				width: "560",
				height: "480",
				rx: "16",
				fill: "oklch(0.18 0.018 175)"
			}),
			/* @__PURE__ */ jsx("rect", {
				x: "20",
				y: "20",
				width: "150",
				height: "440",
				rx: "12",
				fill: "oklch(0.21 0.02 175)"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "38",
				cy: "40",
				r: "6",
				fill: "oklch(0.72 0.085 152)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "52",
				y: "44",
				fontSize: "11",
				fontWeight: "700",
				fill: "oklch(0.94 0.01 280)",
				children: "Centraverse"
			}),
			[
				{
					label: "Overview",
					active: true
				},
				{
					label: "Reports",
					active: false
				},
				{
					label: "Reconciliation",
					active: false
				},
				{
					label: "Automation",
					active: false
				},
				{
					label: "Industries",
					active: false
				}
			].map((n, i) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
				x: "32",
				y: 75 + i * 34,
				width: "126",
				height: "26",
				rx: "6",
				fill: n.active ? "oklch(0.72 0.085 152 / 0.25)" : "transparent"
			}), /* @__PURE__ */ jsx("text", {
				x: "44",
				y: 92 + i * 34,
				fontSize: "10.5",
				fill: n.active ? "oklch(0.92 0.04 140)" : "oklch(0.62 0.02 150)",
				fontWeight: n.active ? 600 : 400,
				children: n.label
			})] }, n.label)),
			/* @__PURE__ */ jsx("rect", {
				x: "188",
				y: "20",
				width: "352",
				height: "34",
				rx: "8",
				fill: "oklch(0.225 0.022 175)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "200",
				y: "41",
				fontSize: "12.5",
				fontWeight: "600",
				fill: "oklch(0.97 0.006 100)",
				children: "Executive Dashboard"
			}),
			/* @__PURE__ */ jsx("rect", {
				x: "448",
				y: "28",
				width: "80",
				height: "16",
				rx: "8",
				fill: "oklch(0.72 0.085 152)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "488",
				y: "39.5",
				fontSize: "9",
				fontWeight: "600",
				textAnchor: "middle",
				fill: "oklch(0.18 0.02 175)",
				children: "Export"
			}),
			[
				{
					x: 188,
					label: "Reconciled",
					val: "$1.24B",
					delta: "+12.4%",
					up: true
				},
				{
					x: 318,
					label: "Automations",
					val: "320+",
					delta: "+18",
					up: true
				},
				{
					x: 448,
					label: "Reports / mo",
					val: "4,800",
					delta: "-2.1%",
					up: false
				}
			].map((c) => /* @__PURE__ */ jsxs("g", { children: [
				/* @__PURE__ */ jsx("rect", {
					x: c.x,
					y: "66",
					width: "116",
					height: "64",
					rx: "10",
					fill: "oklch(0.235 0.022 175)",
					stroke: "oklch(1 0 0 / 0.08)"
				}),
				/* @__PURE__ */ jsx("text", {
					x: c.x + 12,
					y: "84",
					fontSize: "9",
					fill: "oklch(0.66 0.02 150)",
					children: c.label
				}),
				/* @__PURE__ */ jsx("text", {
					x: c.x + 12,
					y: "108",
					fontSize: "17",
					fontWeight: "700",
					fill: "oklch(0.97 0.006 100)",
					children: c.val
				}),
				/* @__PURE__ */ jsxs("text", {
					x: c.x + 12,
					y: "122",
					fontSize: "9",
					fontWeight: "600",
					fill: c.up ? "oklch(0.72 0.085 152)" : "oklch(0.7 0.15 30)",
					children: [
						c.up ? "▲" : "▼",
						" ",
						c.delta
					]
				})
			] }, c.label)),
			/* @__PURE__ */ jsx("rect", {
				x: "188",
				y: "142",
				width: "232",
				height: "160",
				rx: "10",
				fill: "oklch(0.235 0.022 175)",
				stroke: "oklch(1 0 0 / 0.08)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "200",
				y: "162",
				fontSize: "11",
				fontWeight: "600",
				fill: "oklch(0.92 0.015 130)",
				children: "Revenue Trend"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "408",
				y: "162",
				fontSize: "9",
				fontWeight: "600",
				textAnchor: "end",
				fill: "oklch(0.72 0.085 152)",
				children: "$1.24B"
			}),
			/* @__PURE__ */ jsx("polyline", {
				points: "200,260 230,240 260,250 290,210 320,225 350,190 380,200 410,170",
				fill: "none",
				stroke: "oklch(0.76 0.09 142)",
				strokeWidth: "3",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("polyline", {
				points: "200,260 230,240 260,250 290,210 320,225 350,190 380,200 410,170 410,290 200,290",
				fill: "oklch(0.72 0.085 152 / 0.12)",
				stroke: "none"
			}),
			[
				"Jan",
				"Mar",
				"May",
				"Jul"
			].map((m, i) => /* @__PURE__ */ jsx("text", {
				x: 200 + i * 70,
				y: "298",
				fontSize: "8",
				fill: "oklch(0.55 0.02 150)",
				children: m
			}, m)),
			/* @__PURE__ */ jsx("rect", {
				x: "432",
				y: "142",
				width: "108",
				height: "160",
				rx: "10",
				fill: "oklch(0.235 0.022 175)",
				stroke: "oklch(1 0 0 / 0.08)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "452",
				y: "162",
				fontSize: "10",
				fontWeight: "600",
				fill: "oklch(0.92 0.015 130)",
				children: "Automation"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "486",
				cy: "205",
				r: "42",
				fill: "none",
				stroke: "oklch(0.72 0.085 152)",
				strokeWidth: "14",
				strokeDasharray: "180 264"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "486",
				cy: "205",
				r: "42",
				fill: "none",
				stroke: "oklch(0.42 0.03 150)",
				strokeWidth: "14",
				strokeDasharray: "84 264",
				strokeDashoffset: "-180"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "486",
				y: "201",
				fontSize: "17",
				fontWeight: "700",
				textAnchor: "middle",
				fill: "oklch(0.97 0.006 100)",
				children: "68%"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "486",
				y: "214",
				fontSize: "7.5",
				textAnchor: "middle",
				fill: "oklch(0.6 0.02 150)",
				children: "automated"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "486",
				y: "266",
				fontSize: "8",
				textAnchor: "middle",
				fill: "oklch(0.64 0.02 150)",
				children: "320 workflows live"
			}),
			/* @__PURE__ */ jsx("rect", {
				x: "188",
				y: "314",
				width: "352",
				height: "146",
				rx: "10",
				fill: "oklch(0.235 0.022 175)",
				stroke: "oklch(1 0 0 / 0.08)"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "200",
				y: "333",
				fontSize: "11",
				fontWeight: "600",
				fill: "oklch(0.92 0.015 130)",
				children: "Recent Reconciliations"
			}),
			/* @__PURE__ */ jsx("text", {
				x: "520",
				y: "333",
				fontSize: "8",
				textAnchor: "end",
				fill: "oklch(0.6 0.02 150)",
				children: "This week"
			}),
			[
				{
					name: "ACH Batch Reconciliation",
					amount: "$482,910",
					status: "Matched",
					color: "oklch(0.72 0.085 152)"
				},
				{
					name: "Vendor Invoice Sync — Q3",
					amount: "$118,240",
					status: "Automated",
					color: "oklch(0.72 0.085 152)"
				},
				{
					name: "Payroll Ledger Reconciliation",
					amount: "$906,110",
					status: "Review",
					color: "oklch(0.78 0.13 85)"
				},
				{
					name: "Card Settlement Reconciliation",
					amount: "$54,375",
					status: "Matched",
					color: "oklch(0.72 0.085 152)"
				}
			].map((r, i) => /* @__PURE__ */ jsxs("g", { children: [
				/* @__PURE__ */ jsx("rect", {
					x: "200",
					y: 350 + i * 24,
					width: "316",
					height: "16",
					rx: "4",
					fill: "oklch(0.26 0.022 175)"
				}),
				/* @__PURE__ */ jsx("circle", {
					cx: "210",
					cy: 358 + i * 24,
					r: "3",
					fill: r.color
				}),
				/* @__PURE__ */ jsx("text", {
					x: "220",
					y: 361 + i * 24,
					fontSize: "8",
					fill: "oklch(0.85 0.015 130)",
					children: r.name
				}),
				/* @__PURE__ */ jsx("text", {
					x: "440",
					y: 361 + i * 24,
					fontSize: "8",
					fontWeight: "600",
					fill: "oklch(0.9 0.01 130)",
					children: r.amount
				}),
				/* @__PURE__ */ jsx("text", {
					x: "508",
					y: 361 + i * 24,
					fontSize: "7.5",
					fontWeight: "600",
					textAnchor: "end",
					fill: r.color,
					children: r.status
				})
			] }, r.name))
		]
	});
}
function Hero() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-hero-radial" }),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
			/* @__PURE__ */ jsx(PetalMark, { className: "pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] opacity-[0.06] md:-left-16 md:-top-10" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-20 lg:grid-cols-2 lg:gap-8 lg:pt-28",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col justify-center",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur",
							children: [/* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_8px_var(--violet)]" }), "Managed solutions, built for modern operations"]
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "font-display text-5xl font-extrabold leading-[1.05] text-gradient md:text-6xl",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-display-italic font-medium",
									children: "Evolution"
								}),
								" is in our DNA.",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("span", {
									className: "text-gradient-violet",
									children: "Intelligent business solutions"
								}),
								" built for modern operations."
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg",
							children: "Lotus Analytics is a managed solutions and business technology company delivering reporting, reconciliation, automation, custom development, and operational support — all under one roof."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: "/contact",
								className: "inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
								children: ["Talk to our team ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ jsx(Link, {
								to: "/services",
								className: "inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-surface-elevated",
								children: "Explore services"
							})]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ jsx("div", { className: "absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-violet/30 via-transparent to-violet-glow/20 blur-2xl" }), /* @__PURE__ */ jsx("div", {
						className: "overflow-hidden rounded-2xl border border-border card-premium p-3",
						children: /* @__PURE__ */ jsx(DashboardMockup, {})
					})]
				})]
			})
		]
	});
}
function TrustStrip() {
	return /* @__PURE__ */ jsx("section", {
		id: "about",
		className: "border-y border-border/60 bg-surface/30",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4",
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
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("div", {
					className: "grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated",
					children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4 text-violet-glow" })
				}), /* @__PURE__ */ jsx("span", {
					className: "text-sm text-muted-foreground",
					children: label
				})]
			}, label))
		})
	});
}
function Services() {
	return /* @__PURE__ */ jsx("section", {
		id: "services",
		className: "relative py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mx-auto mb-14 max-w-2xl text-center",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "text-xs font-medium uppercase tracking-[0.18em] text-violet-glow",
						children: "What we deliver"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 text-4xl font-bold text-gradient md:text-5xl",
						children: "A managed solutions stack for modern operations"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-muted-foreground",
						children: "Reporting, reconciliation, automation, and custom development — engineered to plug directly into how your business actually runs."
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-7 md:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						icon: Wallet,
						title: "Accounting & Finance",
						desc: "End-to-end finance support, month-end close, and management reporting delivered as a managed service."
					},
					{
						icon: BarChart3,
						title: "Reconciliation",
						desc: "Automated, audit-ready reconciliations across systems, accounts, and high-volume transaction streams."
					},
					{
						icon: Bot,
						title: "RPA & Automation",
						desc: "Bots and workflows that retire repetitive work across finance, operations, and back-office processes."
					},
					{
						icon: LineChart,
						title: "Custom Insights & Reporting",
						desc: "Tailored BI dashboards and reporting pipelines that turn operational data into clear decisions."
					}
				].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxs("div", {
					className: "group relative rounded-2xl p-7 card-premium transition-transform hover:-translate-y-1",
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
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/services",
							className: "mt-5 inline-flex items-center gap-1 text-xs font-medium text-violet-glow opacity-0 transition-opacity group-hover:opacity-100",
							children: ["Learn more ", /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" })]
						})
					]
				}, title))
			})]
		})
	});
}
function Process() {
	return /* @__PURE__ */ jsx("section", {
		className: "border-y border-border/60 bg-surface/30 py-16",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 md:grid-cols-3",
				children: [
					{
						n: "01",
						title: "Assess",
						desc: "We map processes, data, and gaps."
					},
					{
						n: "02",
						title: "Build / Automate",
						desc: "Pipelines, bots, and reporting go live."
					},
					{
						n: "03",
						title: "Support / Optimize",
						desc: "Continuous managed operations."
					}
				].map((s) => /* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-4 rounded-xl border border-border bg-surface/60 p-5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-display text-2xl font-bold text-gradient-violet",
						children: s.n
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
						className: "text-base font-semibold text-foreground",
						children: s.title
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: s.desc
					})] })]
				}, s.n))
			})
		})
	});
}
function Flagship() {
	return /* @__PURE__ */ jsx("section", {
		id: "solutions",
		className: "py-24",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ jsxs("div", {
				className: "relative overflow-hidden rounded-3xl border border-border card-premium",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute -right-20 -top-20 h-80 w-80 rounded-full bg-violet/30 blur-3xl" }),
					/* @__PURE__ */ jsx("div", { className: "absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl" }),
					/* @__PURE__ */ jsxs("div", {
						className: "relative grid gap-10 p-10 md:grid-cols-2 md:p-14",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-glow",
								children: "Flagship platform"
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-4 font-display text-4xl font-bold text-gradient md:text-5xl",
								children: "Centraverse"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 max-w-md text-muted-foreground",
								children: "Our flagship reporting, reconciliation, and asset tracking platform — a single operational fabric for finance and operations teams."
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "mt-6 space-y-3",
								children: [
									"Unified reporting across finance, ops, and supply chain",
									"Built-in reconciliation and exception workflows",
									"Embedded automation with audit trails"
								].map((b) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-2 text-sm text-foreground/90",
									children: [/* @__PURE__ */ jsx(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-violet-glow" }), b]
								}, b))
							}),
							/* @__PURE__ */ jsxs(Link, {
								to: "/centraverse",
								className: "mt-8 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
								children: ["Request a walkthrough ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
							})
						] }), /* @__PURE__ */ jsx("div", {
							className: "relative",
							children: /* @__PURE__ */ jsx("div", {
								className: "grid gap-4 sm:grid-cols-2",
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
									className: "rounded-xl border border-border bg-surface-elevated/60 p-5",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "text-xs uppercase tracking-wider text-muted-foreground",
											children: m.k
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-2 font-display text-2xl font-bold text-foreground",
											children: m.v
										}),
										/* @__PURE__ */ jsx("div", {
											className: "text-xs text-muted-foreground",
											children: m.s
										})
									]
								}, m.k))
							})
						})]
					})
				]
			})
		})
	});
}
function Industries() {
	return /* @__PURE__ */ jsx("section", {
		id: "industries",
		className: "border-t border-border/60 py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-8 flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ jsx("h3", {
					className: "font-display text-2xl font-bold text-foreground",
					children: "Industries we serve"
				}), /* @__PURE__ */ jsx("span", {
					className: "text-sm text-muted-foreground",
					children: "Cross-sector managed operations expertise"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap gap-2",
				children: [
					"Retail & E-commerce",
					"Manufacturing",
					"Logistics & Supply Chain",
					"Financial Services",
					"Healthcare",
					"Real Estate",
					"Professional Services",
					"Technology"
				].map((i) => /* @__PURE__ */ jsx("span", {
					className: "rounded-full border border-border bg-surface/60 px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-violet/50 hover:text-violet-glow",
					children: i
				}, i))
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
						children: "Ready to evolve your operations?"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-3 max-w-xl text-muted-foreground",
						children: "Let's scope a managed solution tailored to your reporting, reconciliation, and automation needs."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-7 flex flex-wrap justify-center gap-3",
						children: [/* @__PURE__ */ jsxs(Link, {
							to: "/contact",
							className: "inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5",
							children: ["Book a discovery call ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ jsx(Link, {
							to: "/testimonials",
							className: "inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-elevated",
							children: "View case studies"
						})]
					})
				]
			})
		})
	});
}
function Home() {
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(Hero, {}),
			/* @__PURE__ */ jsx(TrustStrip, {}),
			/* @__PURE__ */ jsx(Services, {}),
			/* @__PURE__ */ jsx(Process, {}),
			/* @__PURE__ */ jsx(Flagship, {}),
			/* @__PURE__ */ jsx(Industries, {}),
			/* @__PURE__ */ jsx(CTA, {}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { Home as component };
