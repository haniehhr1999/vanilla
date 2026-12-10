"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/data/products";
import { getCategoryLabel } from "@/data/products";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.04 }}
      className="group"
    >
      <Link
        href={`/products/${product.slug}`}
        className="block overflow-hidden rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-blush">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            quality={90}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-chocolate/80 via-chocolate/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-vanilla">
            <p className="text-xs text-vanilla/85">
              {getCategoryLabel(product.category)}
            </p>
            <h3 className="mt-1 text-base font-medium leading-snug sm:text-lg">
              {product.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-vanilla/80">
              {product.shortDescription}
            </p>
            <p className="mt-3 text-sm font-medium text-caramel">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
