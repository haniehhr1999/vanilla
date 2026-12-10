import type { Metadata } from "next";
import { Camera, MapPin, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با من",
  description: `راه‌های ارتباط با ${siteConfig.name}: تماس، واتساپ، اینستاگرام و اطلاعات محدوده ارسال در ${siteConfig.city}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `تماس با من | ${siteConfig.name}`,
    description: "سفارش کیک و هماهنگی ارسال از طریق واتساپ و تماس.",
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <Breadcrumbs items={[{ label: "تماس با من", href: "/contact" }]} />

      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-medium text-chocolate sm:text-4xl">
          تماس با من
        </h1>
        <p className="mt-3 text-base leading-8 text-chocolate/65">
          برای سفارش، سوال درباره طعم‌ها یا هماهنگی زمان تحویل پیام بدهید. معمولاً
          در ساعات کاری سریع پاسخ می‌دهم.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-blush/40 p-6 sm:p-8">
          <h2 className="text-lg font-medium text-chocolate">فرم سفارش سریع</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-[1.5rem] border border-chocolate/10 bg-vanilla/70 p-5">
            <div className="flex items-start gap-3">
              <Phone className="mt-1 size-5 text-caramel" />
              <div>
                <h2 className="font-medium text-chocolate">تلفن / واتساپ</h2>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-2 block text-sm text-chocolate/75 hover:text-chocolate"
                >
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-pistachio-dark hover:underline"
                >
                  گفتگو در واتساپ
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-chocolate/10 bg-vanilla/70 p-5">
            <div className="flex items-start gap-3">
              <Camera className="mt-1 size-5 text-caramel" />
              <div>
                <h2 className="font-medium text-chocolate">اینستاگرام</h2>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-sm text-chocolate/75 hover:text-chocolate"
                >
                  @vanilla.bakery
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-chocolate/10 bg-vanilla/70 p-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 text-caramel" />
              <div>
                <h2 className="font-medium text-chocolate">محدوده ارسال</h2>
                <p className="mt-2 text-sm leading-7 text-chocolate/75">
                  {siteConfig.deliveryArea}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-chocolate/10 bg-vanilla/70 p-5">
            <div className="flex items-start gap-3">
              <Clock className="mt-1 size-5 text-caramel" />
              <div>
                <h2 className="font-medium text-chocolate">زمان آماده‌سازی</h2>
                <p className="mt-2 text-sm leading-7 text-chocolate/75">
                  معمولاً {siteConfig.preparationHours} قبل از تحویل
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
