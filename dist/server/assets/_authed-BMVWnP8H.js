import { t as adminDashboardStats } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/index.tsx
var $$splitComponentImporter = () => import("./_authed-B17sSG-v.js");
var Route = createFileRoute("/admin/_authed/")({
	loader: async () => adminDashboardStats(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
