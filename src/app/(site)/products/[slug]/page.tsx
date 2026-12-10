import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import {
  getCategoryLabel,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
} from "@/lib/catalog";
import { siteConfig } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      url: `${siteConfig.url}/products/${product.slug}`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug);
  const orderText = encodeURIComponent(
    `سلام وانیلا، می‌خواهم «${product.name}» را سفارش بدهم.`
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.image],
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/products/${product.slug}`,
      priceCurrency: "IRR",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="container-page py-12 sm:py-16">
      <JsonLd data={productJsonLd} />
      <Breadcrumbs
        items={[
          { label: "محصولات", href: "/products" },
          { label: product.name },
        ]}
      />

      <article className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            quality={92}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm text-pistachio-dark">
            {getCategoryLabel(product.category)}
          </p>
          <h1 className="mt-2 text-3xl font-medium text-chocolate sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-8 text-chocolate/70">
            {product.description}
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-blush/45 p-4">
              <dt className="text-xs text-chocolate/55">وزن / تعداد</dt>
              <dd className="mt-1 font-medium text-chocolate">{product.weight}</dd>
            </div>
            <div className="rounded-2xl bg-blush/45 p-4">
              <dt className="text-xs text-chocolate/55">قیمت تقریبی</dt>
              <dd className="mt-1 font-medium text-chocolate">
                {formatPrice(product.price)}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-sm font-medium text-chocolate">مواد اصلی</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.ingredients.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-pistachio/30 px-3 py-1 text-xs text-chocolate"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a
                href={`${siteConfig.whatsapp}?text=${orderText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                سفارش این کیک
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">بازگشت به محصولات</Link>
            </Button>
          </div>
        </div>
      </article>

      <section className="mt-20">
        <h2 className="mb-8 text-2xl font-medium text-chocolate">
          پیشنهادهای مشابه
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => (
            <ProductCard
              key={item.slug}
              product={item}
              categoryLabel={getCategoryLabel(item.category)}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
