import { createFileRoute } from "@tanstack/react-router";

import { AdminPageHeader } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { adminGetProduct } from "@/fns/cms";

export const Route = createFileRoute("/admin/_authed/products/$id")({
  loader: async ({ params }) => adminGetProduct({ data: params.id }),
  component: EditProductPage,
});

function EditProductPage() {
  const product = Route.useLoaderData();
  return (
    <div>
      <AdminPageHeader title={`Edit ${product.name}`} description="Update this product listing." />
      <ProductForm initial={product} />
    </div>
  );
}
