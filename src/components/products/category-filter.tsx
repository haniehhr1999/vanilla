"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CatalogCategory } from "@/types/product";
import { cn } from "@/lib/utils";

type CategoryFilterProps = {
  categories: Array<CatalogCategory | { id: "all"; label: string; emoji: string }>;
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const searchParams = useSearchParams();
  const active = searchParams.get("category") ?? "all";

  return (
    <div
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      role="list"
      aria-label="دسته‌بندی محصولات"
    >
      {categories.map((category) => {
        const href =
          category.id === "all"
            ? "/products"
            : `/products?category=${category.id}`;
        const isActive = active === category.id;

        return (
          <Link
            key={category.id}
            href={href}
            role="listitem"
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm transition-all",
              isActive
                ? "border-chocolate bg-chocolate text-vanilla"
                : "border-chocolate/15 bg-vanilla/60 text-chocolate hover:border-caramel hover:bg-blush/70"
            )}
          >
            <span aria-hidden>{category.emoji}</span>
            <span>{category.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
