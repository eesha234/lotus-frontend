import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Menu, X } from "lucide-react";
//#region src/components/site-layout.tsx
var NAV_LINKS = [
	{
		label: "About",
		to: "/about"
	},
	{
		label: "Products",
		to: "/products"
	},
	{
		label: "Services",
		to: "/services"
	},
	{
		label: "Centraverse",
		to: "/centraverse"
	},
	{
		label: "Testimonials",
		to: "/testimonials"
	},
	{
		label: "Blogs",
		to: "/blogs"
	},
	{
		label: "Career",
		to: "/career"
	},
	{
		label: "Contact",
		to: "/contact"
	}
];
function Logo() {
	return /* @__PURE__ */ jsxs(Link, {
		to: "/",
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ jsx("div", {
			className: "grid h-9 w-9 place-items-center rounded-lg bg-white p-1.5 shadow-[0_0_20px_-4px_rgba(255,255,255,0.4)]",
			children: /* @__PURE__ */ jsx("img", {
				src: "/logo.png",
				alt: "Lotus Analytics",
				className: "h-full w-full object-contain"
			})
		}), /* @__PURE__ */ jsxs("span", {
			className: "font-display text-[17px] font-bold tracking-tight text-foreground",
			children: ["Lotus", /* @__PURE__ */ jsx("span", {
				className: "text-muted-foreground font-semibold",
				children: " Analytics"
			})]
		})]
	});
}
function SiteHeader() {
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-6",
			children: [
				/* @__PURE__ */ jsx(Logo, {}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden items-center gap-5 xl:flex",
					children: NAV_LINKS.map((l) => /* @__PURE__ */ jsx(Link, {
						to: l.to,
						activeOptions: { exact: l.to === "/" },
						className: "text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:font-medium",
						children: l.label
					}, l.label))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex items-center gap-3",
					children: /* @__PURE__ */ jsx("button", {
						onClick: () => setOpen(true),
						className: "grid h-9 w-9 place-items-center rounded-md border border-border text-foreground xl:hidden",
						"aria-label": "Open menu",
						children: /* @__PURE__ */ jsx(Menu, { className: "h-4.5 w-4.5" })
					})
				})
			]
		}), open && /* @__PURE__ */ jsxs("div", {
			className: "fixed inset-0 z-[60] xl:hidden",
			children: [/* @__PURE__ */ jsx("div", {
				className: "absolute inset-0 bg-black/60",
				onClick: () => setOpen(false)
			}), /* @__PURE__ */ jsxs("div", {
				className: "absolute right-0 top-0 h-full w-72 border-l border-border bg-background p-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-8 flex items-center justify-between",
					children: [/* @__PURE__ */ jsx(Logo, {}), /* @__PURE__ */ jsx("button", {
						onClick: () => setOpen(false),
						className: "grid h-8 w-8 place-items-center rounded-md border border-border text-foreground",
						"aria-label": "Close menu",
						children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
					})]
				}), /* @__PURE__ */ jsx("nav", {
					className: "flex flex-col gap-1",
					children: NAV_LINKS.map((l) => /* @__PURE__ */ jsx(Link, {
						to: l.to,
						onClick: () => setOpen(false),
						className: "rounded-md px-3 py-2.5 text-sm text-foreground/90 transition-colors hover:bg-surface-elevated data-[status=active]:bg-surface-elevated data-[status=active]:text-violet-glow",
						children: l.label
					}, l.label))
				})]
			})]
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ jsx("footer", {
		className: "border-t border-border/60 bg-surface/40",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 py-14",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid gap-10 md:grid-cols-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ jsx(Logo, {}), /* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-sm text-sm text-muted-foreground",
						children: "Lotus Analytics — a managed solutions and business technology company delivering reporting, reconciliation, automation, and custom development."
					})]
				}), [
					{
						h: "Company",
						l: [
							{
								label: "About company",
								to: "/about"
							},
							{
								label: "Centraverse",
								to: "/centraverse"
							},
							{
								label: "Testimonials & partners",
								to: "/testimonials"
							},
							{
								label: "Contact us",
								to: "/contact"
							}
						]
					},
					{
						h: "Offerings",
						l: [
							{
								label: "Products",
								to: "/products"
							},
							{
								label: "Services",
								to: "/services"
							},
							{
								label: "Blogs",
								to: "/blogs"
							}
						]
					},
					{
						h: "Career",
						l: [
							{
								label: "Job listings",
								to: "/career/jobs"
							},
							{
								label: "Apply now",
								to: "/career/apply"
							},
							{
								label: "About career",
								to: "/career"
							}
						]
					}
				].map((c) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h5", {
					className: "mb-3 text-xs font-semibold uppercase tracking-wider text-foreground",
					children: c.h
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-2",
					children: c.l.map((i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: i.to,
						className: "text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: i.label
					}) }, i.label))
				})] }, c.h))]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row",
				children: [/* @__PURE__ */ jsxs("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Lotus Analytics. All rights reserved."
				] }), /* @__PURE__ */ jsx("span", { children: "Evolution is in our DNA." })]
			})]
		})
	});
}
function PageHero({ eyebrow, title, description, children }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden border-b border-border/60",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-hero-radial" }),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
			/* @__PURE__ */ jsx(PetalMark, { className: "pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.07] md:-right-10 md:-top-32 md:h-[520px] md:w-[520px]" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto max-w-7xl px-6 py-16 md:py-20",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "text-xs font-medium uppercase tracking-[0.18em] text-violet-glow",
						children: eyebrow
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-gradient md:text-5xl",
						children: title
					}),
					description && /* @__PURE__ */ jsx("p", {
						className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
						children: description
					}),
					children
				]
			})
		]
	});
}
/** Brand signature: an abstract lotus petal-fan, echoing the mark in the logo. Used as a quiet watermark. */
function PetalMark({ className }) {
	const petal = (rotate, scale, opacity) => /* @__PURE__ */ jsx("ellipse", {
		cx: "0",
		cy: "-58",
		rx: "26",
		ry: "60",
		fill: "currentColor",
		opacity,
		transform: `rotate(${rotate}) scale(${scale})`
	});
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "-100 -130 200 140",
		className,
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsxs("g", {
			className: "text-violet-glow",
			transform: "translate(0,8)",
			children: [
				petal(-48, .82, .5),
				petal(-24, .94, .65),
				petal(0, 1, .85),
				petal(24, .94, .65),
				petal(48, .82, .5)
			]
		})
	});
}
function SectionLabel({ children }) {
	return /* @__PURE__ */ jsx("span", {
		className: "text-xs font-medium uppercase tracking-[0.18em] text-violet-glow",
		children
	});
}
//#endregion
export { SiteHeader as a, SiteFooter as i, PetalMark as n, SectionLabel as r, PageHero as t };
