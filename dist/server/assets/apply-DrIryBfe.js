import { k as submitApplication } from "./cms-CA7Co5WY.js";
import { t as Route } from "./apply-kwgNp88r.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, CheckCircle2, Upload } from "lucide-react";
//#region src/routes/career/apply.tsx?tsr-split=component
function ApplyPage() {
	const jobListings = Route.useLoaderData();
	const { role } = Route.useSearch();
	const [submitted, setSubmitted] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState(null);
	const [fileName, setFileName] = useState(null);
	async function handleSubmit(e) {
		e.preventDefault();
		setSubmitting(true);
		setError(null);
		const form = new FormData(e.currentTarget);
		try {
			await submitApplication({ data: {
				fullName: String(form.get("fullName") ?? ""),
				email: String(form.get("email") ?? ""),
				phone: String(form.get("phone") ?? ""),
				role: String(form.get("role") ?? ""),
				portfolioUrl: String(form.get("portfolioUrl") ?? ""),
				coverNote: String(form.get("coverNote") ?? ""),
				resumeFileName: fileName
			} });
			setSubmitted(true);
		} catch {
			setError("Couldn't submit your application. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}
	if (submitted) return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx("section", {
				className: "flex min-h-[60vh] items-center justify-center px-6 py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-md rounded-2xl p-8 text-center card-premium",
					children: [
						/* @__PURE__ */ jsx(CheckCircle2, { className: "mx-auto h-12 w-12 text-violet-glow" }),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-4 font-display text-2xl font-bold text-foreground",
							children: "Application received"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Thanks for applying — our team will review your application and reach out if there's a fit."
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/career/jobs",
							className: "mt-6 inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-2.5 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)]",
							children: "Browse more roles"
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Career",
				title: "Candidate application form",
				description: role ? `You're applying for: ${role}` : "Submit a general application — tell us where you'd fit best.",
				children: /* @__PURE__ */ jsxs(Link, {
					to: "/career/jobs",
					className: "mt-6 inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to job listings"]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-2xl px-6",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						className: "space-y-5 rounded-3xl p-8 card-premium md:p-10",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "mb-1.5 block text-xs font-medium text-muted-foreground",
									children: "Full name"
								}), /* @__PURE__ */ jsx("input", {
									name: "fullName",
									required: true,
									type: "text",
									className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
									placeholder: "Jane Doe"
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "mb-1.5 block text-xs font-medium text-muted-foreground",
									children: "Email"
								}), /* @__PURE__ */ jsx("input", {
									name: "email",
									required: true,
									type: "email",
									className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
									placeholder: "jane@email.com"
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "mb-1.5 block text-xs font-medium text-muted-foreground",
									children: "Phone"
								}), /* @__PURE__ */ jsx("input", {
									name: "phone",
									required: true,
									type: "tel",
									className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
									placeholder: "+91 98765 43210"
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "mb-1.5 block text-xs font-medium text-muted-foreground",
									children: "Position applying for"
								}), /* @__PURE__ */ jsxs("select", {
									name: "role",
									defaultValue: role ?? "",
									className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
									children: [/* @__PURE__ */ jsx("option", {
										value: "",
										children: "General application"
									}), jobListings.map((j) => /* @__PURE__ */ jsx("option", {
										value: j.title,
										children: j.title
									}, j.slug))]
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "mb-1.5 block text-xs font-medium text-muted-foreground",
								children: "LinkedIn / Portfolio URL"
							}), /* @__PURE__ */ jsx("input", {
								name: "portfolioUrl",
								type: "url",
								className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
								placeholder: "https://"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "mb-1.5 block text-xs font-medium text-muted-foreground",
								children: "Cover note"
							}), /* @__PURE__ */ jsx("textarea", {
								name: "coverNote",
								rows: 4,
								className: "w-full resize-none rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
								placeholder: "Tell us why you'd be a great fit..."
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "mb-1.5 block text-xs font-medium text-muted-foreground",
								children: "Resume"
							}), /* @__PURE__ */ jsxs("label", {
								className: "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-surface px-3.5 py-6 text-sm text-muted-foreground hover:border-violet/50",
								children: [
									/* @__PURE__ */ jsx(Upload, { className: "h-4 w-4" }),
									fileName ?? "Click to upload PDF or DOCX",
									/* @__PURE__ */ jsx("input", {
										type: "file",
										accept: ".pdf,.doc,.docx",
										className: "hidden",
										onChange: (e) => setFileName(e.target.files?.[0]?.name ?? null)
									})
								]
							})] }),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: submitting,
								className: "w-full rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0",
								children: submitting ? "Submitting…" : "Submit application"
							}),
							error ? /* @__PURE__ */ jsx("p", {
								className: "text-center text-sm text-destructive",
								children: error
							}) : null
						]
					})
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ApplyPage as component };
