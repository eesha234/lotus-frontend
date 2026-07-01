import { t as AdminPageHeader } from "./admin-shell-BufJw0mr.js";
import { t as BlogForm } from "./blog-form-MeY9obP6.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/admin/_authed/blogs/new.tsx?tsr-split=component
function NewBlogPage() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(AdminPageHeader, {
		title: "New post",
		description: "Write a new blog post."
	}), /* @__PURE__ */ jsx(BlogForm, {})] });
}
//#endregion
export { NewBlogPage as component };
