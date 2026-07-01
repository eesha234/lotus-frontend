import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as ServiceForm } from "./service-form-Bz49VxpL.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/services/new.tsx?tsr-split=component
function NewServicePage() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: "New service",
		description: "Create a new service listing."
	}), /* @__PURE__ */ jsx(ServiceForm, {})] });
}
//#endregion
export { NewServicePage as component };
