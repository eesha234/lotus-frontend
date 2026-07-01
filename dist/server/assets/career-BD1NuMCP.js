import { w as getPublishedJobs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/career/index.tsx
var $$splitComponentImporter = () => import("./career-CVoa-M_e.js");
var Route = createFileRoute("/career/")({
	loader: async () => getPublishedJobs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
