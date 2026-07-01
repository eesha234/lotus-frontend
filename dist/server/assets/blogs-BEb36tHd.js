import { S as getPublishedBlogs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/blogs/index.tsx
var $$splitComponentImporter = () => import("./blogs-BlIS1B0w.js");
var Route = createFileRoute("/blogs/")({
	loader: async () => getPublishedBlogs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
