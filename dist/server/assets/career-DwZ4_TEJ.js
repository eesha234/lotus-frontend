import { p as adminListJobs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/career/index.tsx
var $$splitComponentImporter = () => import("./career-CndYZhFx.js");
var Route = createFileRoute("/admin/_authed/career/")({
	loader: async () => adminListJobs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
