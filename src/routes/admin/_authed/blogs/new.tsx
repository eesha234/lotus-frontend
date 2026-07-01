import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { BlogForm } from "@/components/admin/blog-form";

export const Route = createFileRoute("/admin/_authed/blogs/new")({
  component: NewBlogPage,
});

function NewBlogPage() {
  return (
    <div>
      <AdminPageHeader title="New post" description="Write a new blog post." />
      <BlogForm />
    </div>
  );
}
