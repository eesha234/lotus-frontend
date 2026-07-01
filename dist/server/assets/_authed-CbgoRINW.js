import { n as AdminShell } from "./admin-shell-BufJw0mr.js";
import { Outlet } from "@tanstack/react-router";
import { jsx } from "react/jsx-runtime";
//#region src/routes/admin/_authed.tsx?tsr-split=component
function AdminAuthedLayout() {
	return /* @__PURE__ */ jsx(AdminShell, { children: /* @__PURE__ */ jsx(Outlet, {}) });
}
//#endregion
export { AdminAuthedLayout as component };
