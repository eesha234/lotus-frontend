import { c as adminGetProduct } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/products/$id.tsx
var $$splitComponentImporter = () => import("./_id-CVkshGJg.js");
var Route = createFileRoute("/admin/_authed/products/$id")({
	loader: async ({ params }) => adminGetProduct({ data: params.id }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
