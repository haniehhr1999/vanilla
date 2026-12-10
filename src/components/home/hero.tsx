"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[min(88vh,900px)] overflow-hidden bg-[#3a241c]">
      <Image
        src="/images/home/hero-main.jpg"
        alt="کیک تولد خانگی وانیلا با تزیین شکلاتی روی میز جشن"
        fill
        priority
        quality={92}
        sizes="100vw"
        className="object-contain object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-chocolate/80 via-chocolate/45 to-chocolate/15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(84,57,45,0.35),transparent_55%)]" />

      <div className="relative mx-auto flex min-h-[min(88vh,900px)] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl text-vanilla"
        >
          <p className="font-display text-5xl tracking-[0.22em] text-caramel sm:text-6xl md:text-7xl">
            {siteConfig.nameEn}
          </p>
          <h1 className="mt-5 text-2xl font-medium leading-relaxed sm:text-3xl md:text-4xl">
            {siteConfig.slogan}
          </h1>
          <p className="mt-4 max-w-md text-base leading-8 text-vanilla/85 sm:text-lg">
            کیک‌های خونگی با مواد تازه، برای تولد، مناسبت‌ها و لحظه‌های کوچکی که
            می‌خواهند ماندگار شوند.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="soft">
              <Link href="/products">مشاهده محصولات</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-vanilla/40 text-vanilla hover:bg-vanilla/10"
            >
              <Link href="/contact">ثبت سفارش</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
