import { t as Route } from "./_id-HJEWVSMT.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as JobForm } from "./job-form-CfSgZvbo.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/career/$id.tsx?tsr-split=component
function EditJobPage() {
	const job = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: `Edit ${job.title}`,
		description: "Update this job listing."
	}), /* @__PURE__ */ jsx(JobForm, { initial: job })] });
}
//#endregion
export { EditJobPage as component };
