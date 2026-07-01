import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as ProductForm } from "./product-form-tTy0ZG19.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/products/new.tsx?tsr-split=component
function NewProductPage() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: "New product",
		description: "Create a new product listing."
	}), /* @__PURE__ */ jsx(ProductForm, {})] });
}
//#endregion
export { NewProductPage as component };
