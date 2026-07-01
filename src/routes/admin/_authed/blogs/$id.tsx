import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { BlogForm } from "@/components/admin/blog-form";
import { adminGetBlog } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/blogs/$id")({
  loader: async ({ params }) => adminGetBlog({ data: params.id }),
  component: EditBlogPage,
});

function EditBlogPage() {
  const post = Route.useLoaderData();
  return (
    <div>
      <AdminPageHeader title={`Edit ${post.title}`} description="Update this blog post." />
      <BlogForm initial={post} />
    </div>
  );
}
