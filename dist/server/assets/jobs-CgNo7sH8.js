import { w as getPublishedJobs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/career/jobs/index.tsx
var $$splitComponentImporter = () => import("./jobs-UwCEL-oc.js");
var Route = createFileRoute("/career/jobs/")({
	loader: async () => getPublishedJobs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
