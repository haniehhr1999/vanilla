import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره من",
  description: `داستان شکل‌گیری برند ${siteConfig.name} و آشنایی با ${siteConfig.bakerName}، شیرینی‌پز خانگی پشت کیک‌های وانیلا.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `درباره من | ${siteConfig.name}`,
    description: "داستان یک آشپزخانه خانگی که به برند وانیلا تبدیل شد.",
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <Breadcrumbs items={[{ label: "درباره من", href: "/about" }]} />

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush">
          <Image
            src="/images/home/about.jpg"
            alt="آشپزخانه گرم خانگی در حال آماده‌سازی کیک"
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="font-display text-3xl tracking-[0.18em] text-caramel">
            {siteConfig.nameEn}
          </p>
          <h1 className="mt-4 text-3xl font-medium text-chocolate sm:text-4xl">
            سلام، من {siteConfig.bakerName} هستم
          </h1>
          <div className="mt-6 space-y-4 text-base leading-8 text-chocolate/70">
            <p>
              وانیلا از یک آشپزخانه کوچک خانگی شروع شد؛ از عصرهایی که برای تولد
              دوستان کیک می‌پختم و می‌دیدم چقدر یک طعم ساده می‌تواند حال جمع را عوض
              کند.
            </p>
            <p>
              کم‌کم سفارش‌ها بیشتر شد و تصمیم گرفتم این کار را جدی‌تر ادامه بدهم:
              با مواد تازه، دستورهای آزمون‌شده و تزیین‌هایی که اغراق ندارند اما
              صمیمی و شکیل‌اند.
            </p>
            <p>
              امروز وانیلا یعنی کیک خونگی با استاندارد بالاتر؛ برای کسانی که طعم
              واقعی را به ظاهر پرزرق‌وبرق ترجیح می‌دهند.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-blush/50 p-5">
              <p className="text-xs text-chocolate/55">هویت برند</p>
              <p className="mt-2 text-sm leading-7 text-chocolate">
                صمیمیت، کیفیت، دست‌ساز بودن و شیرینی لحظه‌های دوست‌داشتنی
              </p>
            </div>
            <div className="rounded-2xl bg-pistachio/25 p-5">
              <p className="text-xs text-chocolate/55">محدوده فعالیت</p>
              <p className="mt-2 text-sm leading-7 text-chocolate">
                {siteConfig.deliveryArea}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Button asChild size="lg">
              <Link href="/contact">بیایید با هم سفارش بچینیم</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
