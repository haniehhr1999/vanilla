import { Suspense } from "react";
import { CatalogManager } from "@/components/admin/catalog-manager";
import { getCategories, getProductBySlug, getProducts } from "@/lib/catalog";

type CatalogPageProps = {
  searchParams: Promise<{ edit?: string }>;
};

async function CatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const categories = getCategories();
  const products = getProducts();
  const editProduct = edit ? getProductBySlug(edit) : null;

  return (
    <CatalogManager
      categories={categories}
      products={products}
      editProduct={editProduct}
    />
  );
}

export default function AdminCatalogPage({ searchParams }: CatalogPageProps) {
  return (
    <Suspense
      fallback={<p className="text-chocolate/60">در حال بارگذاری کاتالوگ...</p>}
    >
      <CatalogContent searchParams={searchParams} />
    </Suspense>
  );
}
