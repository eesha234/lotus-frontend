import { h as adminListServices } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/services/index.tsx
var $$splitComponentImporter = () => import("./services-D5BxfFi6.js");
var Route = createFileRoute("/admin/_authed/services/")({
	loader: async () => adminListServices(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
