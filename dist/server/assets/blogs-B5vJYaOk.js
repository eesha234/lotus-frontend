import { u as adminListBlogs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/blogs/index.tsx
var $$splitComponentImporter = () => import("./blogs-Bgvq11EL2.js");
var Route = createFileRoute("/admin/_authed/blogs/")({
	loader: async () => adminListBlogs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
