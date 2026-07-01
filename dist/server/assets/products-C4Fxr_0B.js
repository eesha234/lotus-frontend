import { E as getPublishedProducts } from "./cms-CA7Co5WY.js";
import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/products/index.tsx
var $$splitComponentImporter = () => import("./products-CtWY3Q1X.js");
var Route = createFileRoute("/products/")({
	loader: async () => getPublishedProducts(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
