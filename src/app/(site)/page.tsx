import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Testimonials } from "@/components/home/testimonials";
import { ArticleCard } from "@/components/blog/article-card";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { getCategoryLabel, getPopularProducts } from "@/lib/catalog";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const popular = getPopularProducts(4);
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="محصولات محبوب"
          title="کیک‌هایی که بیشتر سفارش داده می‌شوند"
          description="از تولد تا عصرانه؛ چند انتخاب محبوب مشتری‌های وانیلا."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              categoryLabel={getCategoryLabel(product.category)}
              index={index}
            />
          ))}
        </div>
        <div className="mt-10">
          <Button asChild variant="outline">
            <Link href="/products">مشاهده همه محصولات</Link>
          </Button>
        </div>
      </section>

      <section className="bg-blush/35 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="صدای مشتری‌ها"
            title="لحظه‌هایی که شیرین تمام شد"
            description="چند بازخورد واقعی از سفارش‌های اخیر."
          />
          <Testimonials />
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="مجله وانیلا"
          title="مقاله‌هایی برای سفارش بهتر"
          description="راهنمای خرید، نگهداری و تفاوت کیک خانگی با صنعتی."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} index={index} />
          ))}
        </div>
        <div className="mt-10">
          <Button asChild variant="outline">
            <Link href="/blog">همه مقالات</Link>
          </Button>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="overflow-hidden rounded-[2rem] bg-chocolate px-6 py-12 text-vanilla sm:px-10">
          <p className="font-display text-3xl tracking-[0.18em] text-caramel">
            {siteConfig.nameEn}
          </p>
          <h2 className="mt-4 max-w-xl text-2xl font-medium sm:text-3xl">
            آماده‌اید یک مناسبت را شیرین کنید؟
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-8 text-vanilla/75">
            جزئیات سفارش را بفرستید تا ظرف چند ساعت پیشنهاد طعم، وزن و زمان تحویل
            را هماهنگ کنیم.
          </p>
          <div className="mt-8">
            <Button asChild variant="soft" size="lg">
              <Link href="/contact">تماس و سفارش</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
