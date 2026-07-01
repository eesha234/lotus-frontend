import { l as adminGetService } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/services/$id.tsx
var $$splitComponentImporter = () => import("./_id-BINUNQ0w2.js");
var Route = createFileRoute("/admin/_authed/services/$id")({
	loader: async ({ params }) => adminGetService({ data: params.id }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
