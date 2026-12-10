import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/blog/article-content";
import { CommentSection } from "@/components/blog/comment-section";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductCard } from "@/components/products/product-card";
import { getCategoryLabel, getProductBySlug } from "@/lib/catalog";
import { getApprovedCommentsForPage } from "@/lib/comments";
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/blog";
import { formatBlogDate } from "@/lib/date";
import { siteConfig } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ comment?: string }>;
};

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
  };
}

async function BlogComments({
  slug,
  title,
  searchParams,
}: {
  slug: string;
  title: string;
  searchParams: Promise<{ comment?: string }>;
}) {
  const { comment } = await searchParams;
  const comments = getApprovedCommentsForPage("blog", slug);

  return (
    <CommentSection
      pageType="blog"
      pageSlug={slug}
      pageTitle={title}
      comments={comments}
      pendingNotice={comment === "pending"}
    />
  );
}

export default async function BlogPostPage({
  params,
  searchParams,
}: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedProducts = (post.relatedProducts ?? [])
    .map((productSlug) => getProductBySlug(productSlug))
    .filter(Boolean);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: [post.cover],
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: siteConfig.bakerName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/opengraph-image`,
      },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  const morePosts = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="container-page py-12 sm:py-16">
      <JsonLd data={articleJsonLd} />
      <Breadcrumbs
        items={[{ label: "مقالات", href: "/blog" }, { label: post.title }]}
      />

      <article className="mx-auto max-w-3xl">
        <header>
          <p className="text-sm text-chocolate/55">
            {formatBlogDate(post.date)} · {post.readingMinutes} دقیقه مطالعه
          </p>
          <h1 className="mt-3 text-3xl font-medium leading-relaxed text-chocolate sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-8 text-chocolate/65">
            {post.description}
          </p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-blush">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              fill
              priority
              quality={90}
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        </header>

        <ArticleContent content={post.content} />

        {post.tags.length ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-caramel/30 px-3 py-1 text-xs text-chocolate"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <Suspense
          fallback={
            <p className="mt-16 text-sm text-chocolate/55">
              در حال بارگذاری نظرات...
            </p>
          }
        >
          <BlogComments
            slug={post.slug}
            title={post.title}
            searchParams={searchParams}
          />
        </Suspense>
      </article>

      {relatedProducts.length ? (
        <section className="mt-16">
          <h2 className="mb-8 text-2xl font-medium text-chocolate">
            محصولات مرتبط
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product, index) =>
              product ? (
                <ProductCard
                  key={product.slug}
                  product={product}
                  categoryLabel={getCategoryLabel(product.category)}
                  index={index}
                />
              ) : null
            )}
          </div>
        </section>
      ) : null}

      {morePosts.length ? (
        <section className="mt-16 border-t border-chocolate/10 pt-12">
          <h2 className="mb-6 text-xl font-medium text-chocolate">
            ادامه مطالعه
          </h2>
          <ul className="space-y-3">
            {morePosts.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="text-chocolate/80 underline-offset-4 hover:underline"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
