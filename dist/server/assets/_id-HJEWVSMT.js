import { s as adminGetJob } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/career/$id.tsx
var $$splitComponentImporter = () => import("./_id-Dk4P8pd4.js");
var Route = createFileRoute("/admin/_authed/career/$id")({
	loader: async ({ params }) => adminGetJob({ data: params.id }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
