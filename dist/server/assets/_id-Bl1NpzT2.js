import { t as Route } from "./_id-CHcyplDY.js";
import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as BlogForm } from "./blog-form-MeY9obP6.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/blogs/$id.tsx?tsr-split=component
function EditBlogPage() {
	const post = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: `Edit ${post.title}`,
		description: "Update this blog post."
	}), /* @__PURE__ */ jsx(BlogForm, { initial: post })] });
}
//#endregion
export { EditBlogPage as component };
