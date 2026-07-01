import { w as getPublishedJobs } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/career/apply.tsx
var $$splitComponentImporter = () => import("./apply-DrIryBfe.js");
var Route = createFileRoute("/career/apply")({
	validateSearch: (search) => ({ role: typeof search.role === "string" ? search.role : void 0 }),
	loader: async () => getPublishedJobs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
