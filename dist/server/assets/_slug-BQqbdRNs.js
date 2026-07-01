import { D as getPublishedServiceBySlug, O as getPublishedServices } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
//#region src/routes/services/$slug.tsx
var $$splitComponentImporter = () => import("./_slug-DYMlzlWa.js");
var Route = createFileRoute("/services/$slug")({
	loader: async ({ params }) => {
		const service = await getPublishedServiceBySlug({ data: params.slug });
		if (!service) throw notFound();
		return {
			service,
			all: await getPublishedServices()
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
