import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "سوالات متداول",
  description:
    "پاسخ سوال‌های رایج درباره سفارش کیک، زمان آماده‌سازی، ارسال و نگهداری در وانیلا.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "فرآیند سفارش چطور است؟",
    a: "از صفحه تماس یا واتساپ جزئیات مناسبت، تعداد نفرات، تاریخ تحویل و طعم مورد علاقه را بفرستید. پیشنهاد و پیش‌فاکتور برایتان ارسال می‌شود و بعد از تأیید، کیک در نوبت پخت قرار می‌گیرد.",
  },
  {
    q: "زمان آماده‌سازی چقدر است؟",
    a: `معمولاً ${siteConfig.preparationHours}. برای تزیین‌های خاص یا آخر هفته‌ها بهتر است زودتر هماهنگ کنید.`,
  },
  {
    q: "ارسال به کجا انجام می‌شود؟",
    a: `${siteConfig.deliveryArea}. خارج از این محدوده با هماهنگی قبلی بررسی می‌شود.`,
  },
  {
    q: "می‌توانم متن یا عکس روی کیک داشته باشم؟",
    a: "بله. متن کوتاه، رنگ تزیین و سبک کلی را مشخص کنید. برای تصاویر خوراکی یا چاپ خاص باید از قبل هماهنگ شود.",
  },
  {
    q: "حساسیت غذایی را چطور اعلام کنم؟",
    a: "هرگونه حساسیت به آجیل، لبنیات یا محدودیت‌های دیگر را در همان پیام اول بنویسید تا دستور متناسب پیشنهاد شود.",
  },
  {
    q: "هزینه ارسال چگونه محاسبه می‌شود؟",
    a: "بسته به فاصله و ساعت تحویل اعلام می‌شود. در برخی سفارش‌های بالاتر از مبلغ مشخص، ارسال محدوده نزدیک رایگان است.",
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="container-page py-12 sm:py-16">
      <JsonLd data={faqJsonLd} />
      <Breadcrumbs items={[{ label: "سوالات متداول", href: "/faq" }]} />

      <header className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-medium text-chocolate sm:text-4xl">
          سوالات متداول
        </h1>
        <p className="mt-3 text-base leading-8 text-chocolate/65">
          اگر پاسخ‌تان را پیدا نکردید، از صفحه تماس پیام بدهید.
        </p>
      </header>

      <div className="mx-auto max-w-3xl rounded-[2rem] bg-vanilla/80 px-4 sm:px-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, index) => (
            <AccordionItem key={item.q} value={`item-${index}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
