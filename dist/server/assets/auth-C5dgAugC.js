import { n as getCookie } from "./request-response-DKbRKVw6.js";
import { t as getServerFnById } from "./__23tanstack-start-server-fn-resolver-BcXHSLo0.js";
import { i as createServerFn, p as TSS_SERVER_FUNCTION } from "./esm-Dova13aH.js";
//#region node_modules/@tanstack/start-server-core/dist/esm/createSsrRpc.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
//#endregion
//#region src/fns/auth.ts
var SESSION_COOKIE = "lotus_admin_session";
var SESSION_VALUE = "authenticated";
var loginAdmin = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("d619e9d6c21483a69498b09e3a0fe2a40faa518828ad53266f0312e682a610cc"));
var logoutAdmin = createServerFn({ method: "POST" }).handler(createSsrRpc("9bc501950ca1a520d66a0894ab98b2cf40ca440c24fcb7f149b7c3b847ce5a77"));
var checkAdminSession = createServerFn({ method: "GET" }).handler(createSsrRpc("6e5e55d737153da926ff0e70c178ae33714aaf6f4492f1539b5b864ac9c71965"));
/** Throws if the current request doesn't have a valid admin session. Call at the top of every mutating server fn. */
var assertAdmin = () => {
	if (getCookie(SESSION_COOKIE) !== SESSION_VALUE) throw new Error("Not authenticated");
};
//#endregion
export { createSsrRpc as a, logoutAdmin as i, checkAdminSession as n, loginAdmin as r, assertAdmin as t };
