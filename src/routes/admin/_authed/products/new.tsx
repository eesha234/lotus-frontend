import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";

export const Route = createFileRoute("/admin/_authed/products/new")({
  component: NewProductPage,
});

function NewProductPage() {
  return (
    <div>
      <AdminPageHeader title="New product" description="Create a new product listing." />
      <ProductForm />
    </div>
  );
}
