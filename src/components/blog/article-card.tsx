"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { formatBlogDate } from "@/lib/date";
import type { BlogPost } from "@/types/blog";

type ArticleCardProps = {
  post: BlogPost;
  index?: number;
};

export function ArticleCard({ post, index = 0 }: ArticleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 1, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.05 }}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-[1.5rem]"
      >
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-blush">
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <p className="text-xs text-chocolate/55">
          {formatBlogDate(post.date)} · {post.readingMinutes} دقیقه مطالعه
        </p>
        <h3 className="mt-2 text-lg font-medium leading-8 text-chocolate group-hover:text-chocolate/80">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-chocolate/65">
          {post.description}
        </p>
      </Link>
    </motion.article>
  );
}
