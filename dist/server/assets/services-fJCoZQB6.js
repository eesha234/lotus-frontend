import { O as getPublishedServices } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/services/index.tsx
var $$splitComponentImporter = () => import("./services-BNWfVffj.js");
var Route = createFileRoute("/services/")({
	loader: async () => getPublishedServices(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
