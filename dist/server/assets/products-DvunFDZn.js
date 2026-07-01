import { m as adminListProducts } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/admin/_authed/products/index.tsx
var $$splitComponentImporter = () => import("./products-DVLLaFnF.js");
var Route = createFileRoute("/admin/_authed/products/")({
	loader: async () => adminListProducts(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
