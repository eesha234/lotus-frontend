import { a as setCookie, n as getCookie, t as deleteCookie } from "./request-response-DKbRKVw6.js";
import { i as createServerFn } from "./esm-Dova13aH.js";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.js";
//#region src/fns/auth.ts?tss-serverfn-split
var ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
var ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "lotus-admin-2026";
var SESSION_COOKIE = "lotus_admin_session";
var SESSION_VALUE = "authenticated";
var loginAdmin_createServerFn_handler = createServerRpc({
	id: "d619e9d6c21483a69498b09e3a0fe2a40faa518828ad53266f0312e682a610cc",
	name: "loginAdmin",
	filename: "src/fns/auth.ts"
}, (opts) => loginAdmin.__executeServer(opts));
var loginAdmin = createServerFn({ method: "POST" }).validator((data) => data).handler(loginAdmin_createServerFn_handler, async ({ data }) => {
	if (data.username !== ADMIN_USERNAME || data.password !== ADMIN_PASSWORD) return {
		success: false,
		error: "Invalid username or password."
	};
	setCookie(SESSION_COOKIE, SESSION_VALUE, {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
		maxAge: 3600 * 8
	});
	return { success: true };
});
var logoutAdmin_createServerFn_handler = createServerRpc({
	id: "9bc501950ca1a520d66a0894ab98b2cf40ca440c24fcb7f149b7c3b847ce5a77",
	name: "logoutAdmin",
	filename: "src/fns/auth.ts"
}, (opts) => logoutAdmin.__executeServer(opts));
var logoutAdmin = createServerFn({ method: "POST" }).handler(logoutAdmin_createServerFn_handler, async () => {
	deleteCookie(SESSION_COOKIE, { path: "/" });
	return { success: true };
});
var checkAdminSession_createServerFn_handler = createServerRpc({
	id: "6e5e55d737153da926ff0e70c178ae33714aaf6f4492f1539b5b864ac9c71965",
	name: "checkAdminSession",
	filename: "src/fns/auth.ts"
}, (opts) => checkAdminSession.__executeServer(opts));
var checkAdminSession = createServerFn({ method: "GET" }).handler(checkAdminSession_createServerFn_handler, async () => {
	return { authenticated: getCookie(SESSION_COOKIE) === SESSION_VALUE };
});
//#endregion
export { checkAdminSession_createServerFn_handler, loginAdmin_createServerFn_handler, logoutAdmin_createServerFn_handler };
