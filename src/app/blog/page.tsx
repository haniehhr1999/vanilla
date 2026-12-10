import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "مقالات",
  description:
    "مقاله‌های آموزشی وانیلا درباره انتخاب کیک، نگهداری، سفارش مناسبتی و تفاوت کیک خانگی.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `مقالات | ${siteConfig.name}`,
    description: "راهنماهای کاربردی برای سفارش و نگهداری کیک خانگی.",
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="container-page py-12 sm:py-16">
      <Breadcrumbs items={[{ label: "مقالات", href: "/blog" }]} />
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-medium text-chocolate sm:text-4xl">
          مجله وانیلا
        </h1>
        <p className="mt-3 text-base leading-8 text-chocolate/65">
          محتواهای آموزشی برای اینکه سفارش کیک، انتخاب طعم و نگهداری بعد از جشن
          ساده‌تر شود.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-2">
        {posts.map((post, index) => (
          <ArticleCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}
