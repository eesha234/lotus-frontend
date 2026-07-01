import { d as adminListCandidates } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/career/candidates.tsx
var $$splitComponentImporter = () => import("./candidates-B9UnG-Xb.js");
var Route = createFileRoute("/admin/_authed/career/candidates")({
	loader: async () => adminListCandidates(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
