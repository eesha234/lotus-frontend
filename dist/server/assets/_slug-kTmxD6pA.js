import { S as getPublishedBlogs, x as getPublishedBlogBySlug } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
//#region src/routes/blogs/$slug.tsx
var $$splitComponentImporter = () => import("./_slug-DSsR2S29.js");
var Route = createFileRoute("/blogs/$slug")({
	loader: async ({ params }) => {
		const post = await getPublishedBlogBySlug({ data: params.slug });
		if (!post) throw notFound();
		return {
			post,
			all: await getPublishedBlogs()
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
