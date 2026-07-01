import { t as Route } from "./_id-BDXHGlln.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as ServiceForm } from "./service-form-Bz49VxpL.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/services/$id.tsx?tsr-split=component
function EditServicePage() {
	const service = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: `Edit ${service.name}`,
		description: "Update this service listing."
	}), /* @__PURE__ */ jsx(ServiceForm, { initial: service })] });
}
//#endregion
export { EditServicePage as component };
