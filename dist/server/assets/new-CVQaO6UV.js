import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as JobForm } from "./job-form-CfSgZvbo.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/career/new.tsx?tsr-split=component
function NewJobPage() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: "New job listing",
		description: "Create a new open role."
	}), /* @__PURE__ */ jsx(JobForm, {})] });
}
//#endregion
export { NewJobPage as component };
