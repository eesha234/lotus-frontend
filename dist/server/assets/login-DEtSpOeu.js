import { r as loginAdmin } from "./auth-C5dgAugC.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Lock } from "lucide-react";
//#region src/routes/admin/login.tsx?tsr-split=component
function AdminLoginPage() {
	const navigate = useNavigate();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		try {
			const result = await loginAdmin({ data: {
				username,
				password
			} });
			if (result.success) navigate({ to: "/admin" });
			else setError(result.error ?? "Login failed.");
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsx("main", {
		className: "grid min-h-screen place-items-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-sm rounded-2xl p-8 card-premium",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-center text-center",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "grid h-12 w-12 place-items-center rounded-xl border border-violet/40 bg-violet/10",
							children: /* @__PURE__ */ jsx(Lock, { className: "h-5 w-5 text-violet-glow" })
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "mt-4 font-display text-xl font-bold text-foreground",
							children: "Admin sign in"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Lotus Analytics content dashboard"
						})
					]
				}),
				/* @__PURE__ */ jsxs("form", {
					onSubmit: handleSubmit,
					className: "mt-8 space-y-4",
					children: [
						/* @__PURE__ */ jsxs("label", {
							className: "block",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-sm font-medium text-foreground",
								children: "Username"
							}), /* @__PURE__ */ jsx("input", {
								value: username,
								onChange: (e) => setUsername(e.target.value),
								autoComplete: "username",
								required: true,
								className: "mt-1.5 w-full rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
							})]
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "block",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-sm font-medium text-foreground",
								children: "Password"
							}), /* @__PURE__ */ jsx("input", {
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								autoComplete: "current-password",
								required: true,
								className: "mt-1.5 w-full rounded-lg border border-input bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-violet/50 focus:ring-1 focus:ring-violet/30"
							})]
						}),
						error ? /* @__PURE__ */ jsx("p", {
							className: "text-sm text-destructive",
							children: error
						}) : null,
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: loading,
							className: "mt-2 w-full rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-background shadow-[0_8px_24px_-8px_var(--violet)] transition-transform hover:-translate-y-0.5 disabled:opacity-60",
							children: loading ? "Signing in…" : "Sign in"
						})
					]
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "mt-6 text-center text-xs text-muted-foreground",
					children: [
						"Demo credentials: ",
						/* @__PURE__ */ jsx("span", {
							className: "font-mono",
							children: "admin"
						}),
						" /",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "font-mono",
							children: "lotus-admin-2026"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { AdminLoginPage as component };
