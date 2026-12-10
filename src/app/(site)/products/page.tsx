import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CategoryFilter } from "@/components/products/category-filter";
import { ProductCard } from "@/components/products/product-card";
import {
  getCategoryLabel,
  getFilterCategories,
  getProductsByCategory,
} from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "منوی کیک و شیرینی خانگی وانیلا: کیک تولد، شکلاتی، میوه‌ای، چیزکیک، کاپ‌کیک و دسر.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: `محصولات | ${siteConfig.name}`,
    description:
      "منوی کیک و شیرینی خانگی وانیلا با دسته‌بندی و جزئیات هر محصول.",
    url: `${siteConfig.url}/products`,
  },
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

async function ProductResults({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = getProductsByCategory(category);
  const title =
    category && category !== "all"
      ? getCategoryLabel(category)
      : "همه محصولات";

  return (
    <>
      <p className="mt-8 mb-6 text-sm text-chocolate/55">
        در حال نمایش: {title} ({products.length.toLocaleString("fa-IR")} مورد)
      </p>

      {products.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              categoryLabel={getCategoryLabel(product.category)}
              index={index}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-[1.5rem] bg-blush/40 px-6 py-10 text-chocolate/70">
          محصولی در این دسته پیدا نشد.
        </p>
      )}
    </>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const categories = getFilterCategories();

  return (
    <div className="container-page py-12 sm:py-16">
      <Breadcrumbs items={[{ label: "محصولات", href: "/products" }]} />
      <header className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-medium text-chocolate sm:text-4xl">
          محصولات وانیلا
        </h1>
        <p className="mt-3 text-base leading-8 text-chocolate/65">
          دسته‌بندی را انتخاب کنید و جزئیات هر کیک را ببینید. قیمت‌ها مربوط به
          نسخه استاندارد هستند و تزیین اختصاصی جداگانه هماهنگ می‌شود.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="mb-8 h-12 animate-pulse rounded-2xl bg-blush/50" />
        }
      >
        <CategoryFilter categories={categories} />
      </Suspense>

      <Suspense
        fallback={
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] animate-pulse rounded-[1.75rem] bg-blush/50"
              />
            ))}
          </div>
        }
      >
        <ProductResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
