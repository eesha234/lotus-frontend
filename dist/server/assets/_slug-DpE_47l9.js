import { C as getPublishedJobBySlug } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
//#region src/routes/career/jobs/$slug.tsx
var $$splitComponentImporter = () => import("./_slug-CmLRJ8vn.js");
var Route = createFileRoute("/career/jobs/$slug")({
	loader: async ({ params }) => {
		const job = await getPublishedJobBySlug({ data: params.slug });
		if (!job) throw notFound();
		return job;
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
