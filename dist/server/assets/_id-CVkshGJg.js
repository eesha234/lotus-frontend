import { t as Route } from "./_id-3iZrJeka.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as ProductForm } from "./product-form-tTy0ZG19.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/products/$id.tsx?tsr-split=component
function EditProductPage() {
	const product = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: `Edit ${product.name}`,
		description: "Update this product listing."
	}), /* @__PURE__ */ jsx(ProductForm, { initial: product })] });
}
//#endregion
export { EditProductPage as component };
