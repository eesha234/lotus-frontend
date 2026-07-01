import { A as submitContactEnquiry } from "./cms-CA7Co5WY.js";
import { a as SiteHeader, i as SiteFooter, t as PageHero } from "./site-layout-D7hm54I6.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
//#region src/routes/contact.tsx?tsr-split=component
function ContactInfo() {
	return /* @__PURE__ */ jsx("div", {
		className: "space-y-5",
		children: [
			{
				icon: Mail,
				label: "Email",
				value: "hello@lotusanalytics.com"
			},
			{
				icon: Phone,
				label: "Phone",
				value: "+91 98765 43210"
			},
			{
				icon: MapPin,
				label: "Office",
				value: "Jabalpur, Madhya Pradesh, India"
			}
		].map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxs("div", {
			className: "flex items-start gap-4 rounded-xl border border-border bg-surface-elevated/60 p-5",
			children: [/* @__PURE__ */ jsx("div", {
				className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet/20 to-transparent ring-1 ring-violet/40",
				children: /* @__PURE__ */ jsx(Icon, { className: "h-4.5 w-4.5 text-violet-glow" })
			}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "text-xs uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-1 text-sm font-medium text-foreground",
				children: value
			})] })]
		}, label))
	});
}
function ContactForm() {
	const [submitted, setSubmitted] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState(null);
	async function handleSubmit(e) {
		e.preventDefault();
		setSubmitting(true);
		setError(null);
		const form = new FormData(e.currentTarget);
		try {
			await submitContactEnquiry({ data: {
				name: String(form.get("name") ?? ""),
				email: String(form.get("email") ?? ""),
				company: String(form.get("company") ?? ""),
				phone: String(form.get("phone") ?? ""),
				message: String(form.get("message") ?? "")
			} });
			setSubmitted(true);
		} catch {
			setError("Couldn't send your message. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}
	if (submitted) return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col items-center justify-center rounded-3xl p-10 text-center card-premium",
		children: [
			/* @__PURE__ */ jsx(CheckCircle2, { className: "h-12 w-12 text-violet-glow" }),
			/* @__PURE__ */ jsx("h3", {
				className: "mt-4 font-display text-xl font-bold text-foreground",
				children: "Message sent"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Thanks for reaching out — our team will get back to you within one business day."
			})
		]
	});
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: handleSubmit,
		className: "space-y-5 rounded-3xl p-8 card-premium md:p-10",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					className: "mb-1.5 block text-xs font-medium text-muted-foreground",
					children: "Full name"
				}), /* @__PURE__ */ jsx("input", {
					name: "name",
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
					placeholder: "jane@company.com"
				})] })]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					className: "mb-1.5 block text-xs font-medium text-muted-foreground",
					children: "Company"
				}), /* @__PURE__ */ jsx("input", {
					name: "company",
					type: "text",
					className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
					placeholder: "Company name"
				})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					className: "mb-1.5 block text-xs font-medium text-muted-foreground",
					children: "Phone"
				}), /* @__PURE__ */ jsx("input", {
					name: "phone",
					type: "tel",
					className: "w-full rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
					placeholder: "+91 98765 43210"
				})] })]
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
				className: "mb-1.5 block text-xs font-medium text-muted-foreground",
				children: "Message"
			}), /* @__PURE__ */ jsx("textarea", {
				name: "message",
				required: true,
				rows: 5,
				className: "w-full resize-none rounded-lg border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-violet/60",
				placeholder: "Tell us about your operations and what you're looking for..."
			})] }),
			/* @__PURE__ */ jsx("button", {
				type: "submit",
				disabled: submitting,
				className: "w-full rounded-lg bg-violet px-5 py-3 text-sm font-medium text-background shadow-[0_12px_40px_-12px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0",
				children: submitting ? "Sending…" : "Send message"
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "text-center text-sm text-destructive",
				children: error
			}) : null
		]
	});
}
function ContactPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Contact us",
				title: "Let's talk about your operations",
				description: "Tell us what you're working on — reporting, reconciliation, automation, or all three — and our team will get back to you within one business day."
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1fr_1.4fr]",
					children: [/* @__PURE__ */ jsx(ContactInfo, {}), /* @__PURE__ */ jsx(ContactForm, {})]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ContactPage as component };
