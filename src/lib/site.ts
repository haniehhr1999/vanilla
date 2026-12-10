export const siteConfig = {
  name: "وانیلا",
  nameEn: "VANILLA",
  slogan: "شیرینی لحظه‌های دوست‌داشتنی",
  description:
    "وانیلا؛ کیک و شیرینی خانگی با مواد تازه. سفارش کیک تولد، چیزکیک، کاپ‌کیک و دسر با طعم واقعی خونگی.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vanilla-bakery.ir",
  locale: "fa_IR",
  city: "تهران",
  deliveryArea: "تهران و حومه (تا شعاع ۳۰ کیلومتر)",
  phone: "09120000000",
  phoneDisplay: "۰۹۱۲۰۰۰۰۰۰۰",
  email: "hello@vanilla-bakery.ir",
  instagram: "https://instagram.com/vanilla.bakery",
  whatsapp: "https://wa.me/989120000000",
  address: "تهران — سفارش آنلاین و ارسال در محدوده",
  bakerName: "هما منصف",
  preparationHours: "۲۴ تا ۴۸ ساعت",
} as const;

export const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/blog", label: "مقالات" },
  { href: "/about", label: "درباره من" },
  { href: "/contact", label: "تماس با من" },
  { href: "/faq", label: "سوالات متداول" },
] as const;
