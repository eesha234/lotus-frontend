import { n as checkAdminSession } from "./auth-C5dgAugC.js";
import { t as Route$12 } from "./services-fJCoZQB6.js";
import { t as Route$13 } from "./products-C4Fxr_0B.js";
import { t as Route$14 } from "./career-BD1NuMCP.js";
import { t as Route$15 } from "./blogs-BEb36tHd.js";
import { t as Route$16 } from "./_slug-BQqbdRNs.js";
import { t as Route$17 } from "./_slug-Cg_dJNod.js";
import { t as Route$18 } from "./apply-kwgNp88r.js";
import { t as Route$19 } from "./_slug-kTmxD6pA.js";
import { t as Route$20 } from "./jobs-CgNo7sH8.js";
import { t as Route$21 } from "./_authed-BMVWnP8H.js";
import { t as Route$22 } from "./_slug-DpE_47l9.js";
import { t as Route$23 } from "./services-Cj9E4GXF.js";
import { t as Route$24 } from "./products-DvunFDZn.js";
import { t as Route$25 } from "./contact-D_YOEa2T.js";
import { t as Route$26 } from "./career-DwZ4_TEJ.js";
import { t as Route$27 } from "./blogs-B5vJYaOk.js";
import { t as Route$28 } from "./_id-BDXHGlln.js";
import { t as Route$29 } from "./_id-3iZrJeka.js";
import { t as Route$30 } from "./candidates-BfNeLuFM.js";
import { t as Route$31 } from "./_id-HJEWVSMT.js";
import { t as Route$32 } from "./_id-CHcyplDY.js";
import { useEffect } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, redirect, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
//#region src/styles.css?url
var styles_default = "/assets/styles-BFxVjK93.css";
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		console.error("Root error boundary caught:", error);
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Lotus Analytics — Intelligent business solutions for modern operations" },
			{
				name: "description",
				content: "Lotus Analytics is a SaaS-based managed solutions powerhouse delivering reporting, reconciliation, automation, custom development, and operational support."
			},
			{
				property: "og:title",
				content: "Lotus Analytics"
			},
			{
				property: "og:description",
				content: "Reporting, reconciliation, RPA, and custom insights — built for modern operations."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	return /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsx(Outlet, {})
	});
}
//#endregion
//#region src/routes/testimonials.tsx
var $$splitComponentImporter$10 = () => import("./testimonials-Bs5OfArI.js");
var Route$10 = createFileRoute("/testimonials")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
//#endregion
//#region src/routes/contact.tsx
var $$splitComponentImporter$9 = () => import("./contact-DMxwYbSM.js");
var Route$9 = createFileRoute("/contact")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
//#endregion
//#region src/routes/centraverse.tsx
var $$splitComponentImporter$8 = () => import("./centraverse-B-EbKLqm.js");
var Route$8 = createFileRoute("/centraverse")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
//#endregion
//#region src/routes/about.tsx
var $$splitComponentImporter$7 = () => import("./about-DOQjXXNa.js");
var Route$7 = createFileRoute("/about")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter$6 = () => import("./routes-B6qXrFhm.js");
var Route$6 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
//#endregion
//#region src/routes/admin/login.tsx
var $$splitComponentImporter$5 = () => import("./login-DEtSpOeu.js");
var Route$5 = createFileRoute("/admin/login")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
//#endregion
//#region src/routes/admin/_authed.tsx
var $$splitComponentImporter$4 = () => import("./_authed-CbgoRINW.js");
var Route$4 = createFileRoute("/admin/_authed")({
	beforeLoad: async () => {
		const { authenticated } = await checkAdminSession();
		if (!authenticated) throw redirect({ to: "/admin/login" });
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
//#endregion
//#region src/routes/admin/_authed/services/new.tsx
var $$splitComponentImporter$3 = () => import("./new-BasfXBIV.js");
var Route$3 = createFileRoute("/admin/_authed/services/new")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
//#endregion
//#region src/routes/admin/_authed/products/new.tsx
var $$splitComponentImporter$2 = () => import("./new-xdEY_76w.js");
var Route$2 = createFileRoute("/admin/_authed/products/new")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
//#endregion
//#region src/routes/admin/_authed/career/new.tsx
var $$splitComponentImporter$1 = () => import("./new-CVQaO6UV.js");
var Route$1 = createFileRoute("/admin/_authed/career/new")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
//#endregion
//#region src/routes/admin/_authed/blogs/new.tsx
var $$splitComponentImporter = () => import("./new-CNwbjU7f.js");
var Route = createFileRoute("/admin/_authed/blogs/new")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
//#region src/routeTree.gen.ts
var TestimonialsRoute = Route$10.update({
	id: "/testimonials",
	path: "/testimonials",
	getParentRoute: () => Route$11
});
var ContactRoute = Route$9.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$11
});
var CentraverseRoute = Route$8.update({
	id: "/centraverse",
	path: "/centraverse",
	getParentRoute: () => Route$11
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$11
});
var IndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var ServicesIndexRoute = Route$12.update({
	id: "/services/",
	path: "/services/",
	getParentRoute: () => Route$11
});
var ProductsIndexRoute = Route$13.update({
	id: "/products/",
	path: "/products/",
	getParentRoute: () => Route$11
});
var CareerIndexRoute = Route$14.update({
	id: "/career/",
	path: "/career/",
	getParentRoute: () => Route$11
});
var BlogsIndexRoute = Route$15.update({
	id: "/blogs/",
	path: "/blogs/",
	getParentRoute: () => Route$11
});
var ServicesSlugRoute = Route$16.update({
	id: "/services/$slug",
	path: "/services/$slug",
	getParentRoute: () => Route$11
});
var ProductsSlugRoute = Route$17.update({
	id: "/products/$slug",
	path: "/products/$slug",
	getParentRoute: () => Route$11
});
var CareerApplyRoute = Route$18.update({
	id: "/career/apply",
	path: "/career/apply",
	getParentRoute: () => Route$11
});
var BlogsSlugRoute = Route$19.update({
	id: "/blogs/$slug",
	path: "/blogs/$slug",
	getParentRoute: () => Route$11
});
var AdminLoginRoute = Route$5.update({
	id: "/admin/login",
	path: "/admin/login",
	getParentRoute: () => Route$11
});
var AdminAuthedRoute = Route$4.update({
	id: "/admin/_authed",
	path: "/admin",
	getParentRoute: () => Route$11
});
var CareerJobsIndexRoute = Route$20.update({
	id: "/career/jobs/",
	path: "/career/jobs/",
	getParentRoute: () => Route$11
});
var AdminAuthedIndexRoute = Route$21.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminAuthedRoute
});
var CareerJobsSlugRoute = Route$22.update({
	id: "/career/jobs/$slug",
	path: "/career/jobs/$slug",
	getParentRoute: () => Route$11
});
var AdminAuthedServicesIndexRoute = Route$23.update({
	id: "/services/",
	path: "/services/",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedProductsIndexRoute = Route$24.update({
	id: "/products/",
	path: "/products/",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedContactIndexRoute = Route$25.update({
	id: "/contact/",
	path: "/contact/",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedCareerIndexRoute = Route$26.update({
	id: "/career/",
	path: "/career/",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedBlogsIndexRoute = Route$27.update({
	id: "/blogs/",
	path: "/blogs/",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedServicesNewRoute = Route$3.update({
	id: "/services/new",
	path: "/services/new",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedServicesIdRoute = Route$28.update({
	id: "/services/$id",
	path: "/services/$id",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedProductsNewRoute = Route$2.update({
	id: "/products/new",
	path: "/products/new",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedProductsIdRoute = Route$29.update({
	id: "/products/$id",
	path: "/products/$id",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedCareerNewRoute = Route$1.update({
	id: "/career/new",
	path: "/career/new",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedCareerCandidatesRoute = Route$30.update({
	id: "/career/candidates",
	path: "/career/candidates",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedCareerIdRoute = Route$31.update({
	id: "/career/$id",
	path: "/career/$id",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedBlogsNewRoute = Route.update({
	id: "/blogs/new",
	path: "/blogs/new",
	getParentRoute: () => AdminAuthedRoute
});
var AdminAuthedRouteChildren = {
	AdminAuthedIndexRoute,
	AdminAuthedBlogsIdRoute: Route$32.update({
		id: "/blogs/$id",
		path: "/blogs/$id",
		getParentRoute: () => AdminAuthedRoute
	}),
	AdminAuthedBlogsNewRoute,
	AdminAuthedCareerIdRoute,
	AdminAuthedCareerCandidatesRoute,
	AdminAuthedCareerNewRoute,
	AdminAuthedProductsIdRoute,
	AdminAuthedProductsNewRoute,
	AdminAuthedServicesIdRoute,
	AdminAuthedServicesNewRoute,
	AdminAuthedBlogsIndexRoute,
	AdminAuthedCareerIndexRoute,
	AdminAuthedContactIndexRoute,
	AdminAuthedProductsIndexRoute,
	AdminAuthedServicesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	CentraverseRoute,
	ContactRoute,
	TestimonialsRoute,
	AdminAuthedRoute: AdminAuthedRoute._addFileChildren(AdminAuthedRouteChildren),
	AdminLoginRoute,
	BlogsSlugRoute,
	CareerApplyRoute,
	ProductsSlugRoute,
	ServicesSlugRoute,
	BlogsIndexRoute,
	CareerIndexRoute,
	ProductsIndexRoute,
	ServicesIndexRoute,
	CareerJobsSlugRoute,
	CareerJobsIndexRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
