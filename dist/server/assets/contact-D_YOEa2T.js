import { f as adminListEnquiries } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/contact/index.tsx
var $$splitComponentImporter = () => import("./contact-BSDXoo4S.js");
var Route = createFileRoute("/admin/_authed/contact/")({
	loader: async () => adminListEnquiries(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
