import { E as getPublishedProducts, T as getPublishedProductBySlug } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
//#region src/routes/products/$slug.tsx
var $$splitComponentImporter = () => import("./_slug-B-ym4T-R.js");
var Route = createFileRoute("/products/$slug")({
	loader: async ({ params }) => {
		const product = await getPublishedProductBySlug({ data: params.slug });
		if (!product) throw notFound();
		return {
			product,
			all: await getPublishedProducts()
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
