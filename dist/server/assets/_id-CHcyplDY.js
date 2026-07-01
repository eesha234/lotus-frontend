import { o as adminGetBlog } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/blogs/$id.tsx
var $$splitComponentImporter = () => import("./_id-Bl1NpzT2.js");
var Route = createFileRoute("/admin/_authed/blogs/$id")({
	loader: async ({ params }) => adminGetBlog({ data: params.id }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
