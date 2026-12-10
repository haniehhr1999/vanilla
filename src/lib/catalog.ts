import "server-only";
import fs from "fs";
import path from "path";
import type { Catalog, CatalogCategory, Product } from "@/types/product";

const catalogPath = path.join(process.cwd(), "data", "catalog.json");

const seedCatalog: Catalog = {
  categories: [
    { id: "birthday", label: "کیک تولد", emoji: "🎂" },
    { id: "chocolate", label: "کیک شکلاتی", emoji: "🍫" },
    { id: "fruit", label: "کیک میوه‌ای", emoji: "🍓" },
    { id: "homemade", label: "کیک خانگی", emoji: "🥮" },
    { id: "cheesecake", label: "چیزکیک", emoji: "🍰" },
    { id: "cupcake", label: "کاپ کیک", emoji: "🧁" },
    { id: "occasion", label: "کیک مناسبتی", emoji: "💝" },
    { id: "dessert", label: "دسر / حلوا", emoji: "🍮" },
    { id: "cookie", label: "کوکی", emoji: "🍪" },
  ],
  products: [
    {
      slug: "vanilla-dream-birthday",
      name: "کیک تولد رویای وانیلی",
      shortDescription: "کیک اسفنجی وانیلی با کرم کره سبک و تزیین گل‌های خامه",
      description:
        "یک کیک تولد کلاسیک با طعم وانیل واقعی ماداگاسکار، لایه‌های اسفنجی نرم و کرم سبک که برای مهمانی‌های خانوادگی عالی است. امکان نوشتن متن روی کیک و انتخاب رنگ تزیین وجود دارد.",
      category: "birthday",
      price: 1850000,
      weight: "۱٫۵ کیلوگرم",
      ingredients: ["آرد", "تخم‌مرغ", "شکر", "وانیل", "کره", "خامه"],
      popular: true,
      image: "/images/products/vanilla-dream.jpg",
      imageAlt: "کیک تولد وانیلی با تزیین خامه سفید",
    },
    {
      slug: "dark-chocolate-layer",
      name: "کیک شکلات تلخ لایه‌ای",
      shortDescription: "لایه‌های کیک شکلاتی با گاناش ۷۰٪ کاکائو",
      description:
        "برای عاشقان شکلات تلخ. کیک مرطوب شکلاتی با گاناش غلیظ و طعم عمیق کاکائو. مناسب جشن‌های صمیمی و عصرانه خاص.",
      category: "chocolate",
      price: 1650000,
      weight: "۱٫۲ کیلوگرم",
      ingredients: ["کاکائو", "شکلات تلخ", "تخم‌مرغ", "کره", "خامه"],
      popular: true,
      image: "/images/products/dark-chocolate.jpg",
      imageAlt: "کیک شکلاتی لایه‌ای با گاناش براق",
    },
    {
      slug: "berry-garden-cake",
      name: "کیک باغ توت",
      shortDescription: "اسفنج لیمویی با کرم ماست و میوه‌های فصل",
      description:
        "ترکیب تازه لیمو، ماست یونانی و توت‌فرنگی و بلوبری. سبک، معطر و مناسب روزهای گرم. تزیین با میوه تازه فصل انجام می‌شود.",
      category: "fruit",
      price: 1950000,
      weight: "۱٫۴ کیلوگرم",
      ingredients: ["لیمو", "ماست", "توت‌فرنگی", "بلوبری", "آرد"],
      popular: true,
      image: "/images/products/berry-garden.jpg",
      imageAlt: "کیک میوه‌ای با توت‌فرنگی تازه",
    },
    {
      slug: "homemade-saffron-cake",
      name: "کیک خانگی زعفرانی",
      shortDescription: "عطر زعفران و هل، طعم خاطره‌انگیز مادربزرگ",
      description:
        "نسخه خونگی با زعفران اصل و هل تازه کوبیده. بافت متراکم‌تر از کیک اسفنجی و مناسب عصرانه چای. بدون تزیین اغراق‌آمیز؛ فقط کیفیت.",
      category: "homemade",
      price: 980000,
      weight: "۹۰۰ گرم",
      ingredients: ["زعفران", "هل", "آرد", "روغن", "تخم‌مرغ"],
      popular: true,
      image: "/images/products/saffron.jpg",
      imageAlt: "کیک خانگی ساده برش‌خورده روی میز چوبی",
    },
    {
      slug: "newyork-cheesecake",
      name: "چیزکیک نیویورکی",
      shortDescription: "چیزکیک پخته با پایه بیسکویت کره‌ای",
      description:
        "چیزکیک کلاسیک با پنیر خامه‌ای، بافت خامه‌ای و پایه ترد. سرو سرد؛ امکان افزودن سس توت یا کارامل.",
      category: "cheesecake",
      price: 1450000,
      weight: "۱ کیلوگرم",
      ingredients: ["پنیر خامه‌ای", "بیسکویت", "کره", "خامه", "وانیل"],
      popular: true,
      image: "/images/products/cheesecake.jpg",
      imageAlt: "برش چیزکیک خامه‌ای با توت",
    },
    {
      slug: "pistachio-cupcakes",
      name: "کاپ‌کیک پسته‌ای",
      shortDescription: "بسته ۶ تایی با فراستینگ پسته‌ای طبیعی",
      description:
        "کاپ‌کیک نرم با پودر پسته و فراستینگ ملایم. مناسب گیفت تولد و دورهمی‌های کوچک. رنگ طبیعی پسته، بدون رنگ مصنوعی.",
      category: "cupcake",
      price: 720000,
      weight: "۶ عدد",
      ingredients: ["پسته", "آرد", "کره", "شکر", "تخم‌مرغ"],
      image: "/images/products/cupcakes.jpg",
      imageAlt: "کاپ‌کیک‌های رنگی با فراستینگ",
    },
    {
      slug: "anniversary-rose-cake",
      name: "کیک سالگرد رز مخملی",
      shortDescription: "کیک مخملی قرمز با کرم پنیر و گل رز خوراکی",
      description:
        "انتخاب محبوب برای سالگرد ازدواج و ولنتاین. طعم ملایم کاکائو، رنگ مخملی و تزیین ظریف رز. بسته‌بندی کادویی همراه سفارش.",
      category: "occasion",
      price: 2100000,
      weight: "۱٫۳ کیلوگرم",
      ingredients: ["کاکائو", "کرم پنیر", "چغندر", "کره", "آرد"],
      image: "/images/products/rose-cake.jpg",
      imageAlt: "کیک مناسبتی با تزیین گل رز",
    },
    {
      slug: "caramel-pudding",
      name: "پودینگ کاراملی خانگی",
      shortDescription: "دسر نرم کاراملی در ظرف شیشه‌ای",
      description:
        "دسر خامه‌ای با لایه کارامل خانگی. مناسب دو نفر؛ سرد سرو می‌شود. ایده‌آل برای تکمیل سفارش کیک.",
      category: "dessert",
      price: 280000,
      weight: "۲ نفره",
      ingredients: ["شیر", "تخم‌مرغ", "شکر", "وانیل"],
      image: "/images/products/pudding.jpg",
      imageAlt: "دسر خامه‌ای در ظرف شیشه‌ای",
    },
    {
      slug: "brown-butter-cookies",
      name: "کوکی کره قهوه‌ای",
      shortDescription: "باکس ۱۲ تایی با عطر کاراملی کره",
      description:
        "کوکی‌های ترد با کره قهوه‌ای و شکلات چیپسی. ماندگاری خوب و مناسب هدیه سازمانی یا پذیرایی مهمان.",
      category: "cookie",
      price: 450000,
      weight: "۱۲ عدد",
      ingredients: ["کره", "آرد", "شکر قهوه‌ای", "شکلات"],
      image: "/images/products/cookies.jpg",
      imageAlt: "کوکی شکلاتی تازه از فر",
    },
    {
      slug: "lemon-blueberry-cake",
      name: "کیک لیمو و بلوبری",
      shortDescription: "طعم ترش‌وشیرین تابستانی",
      description:
        "اسفنج لیمویی با بلوبری تازه و گلیز لیمو. سبک و معطر؛ یکی از پرفروش‌های فصل گرم.",
      category: "fruit",
      price: 1750000,
      weight: "۱٫۲ کیلوگرم",
      ingredients: ["لیمو", "بلوبری", "ماست", "آرد", "تخم‌مرغ"],
      image: "/images/products/lemon-blueberry.jpg",
      imageAlt: "کیک لیمویی با میوه آبی",
    },
    {
      slug: "triple-chocolate-fudge",
      name: "فادج سه‌شکلات",
      shortDescription: "ترکیب شکلات شیری، تلخ و سفید",
      description:
        "کیک متراکم شکلاتی برای کسانی که طعم غلیظ می‌خواهند. رویه فادج براق و مغز شکلاتی.",
      category: "chocolate",
      price: 1550000,
      weight: "۱ کیلوگرم",
      ingredients: ["شکلات تلخ", "شکلات شیری", "شکلات سفید", "کره"],
      image: "/images/products/triple-chocolate.jpg",
      imageAlt: "کیک شکلاتی غلیظ با رویه فادج",
    },
    {
      slug: "mini-birthday-box",
      name: "باکس مینی کیک تولد",
      shortDescription: "چهار مینی کیک با طعم‌های متنوع",
      description:
        "اگر مهمانی کوچک دارید یا می‌خواهید چند طعم را امتحان کنید، این باکس انتخاب هوشمندانه‌ای است. شامل وانیل، شکلات، توت و پسته.",
      category: "birthday",
      price: 1100000,
      weight: "۴ عدد مینی",
      ingredients: ["وانیل", "شکلات", "توت", "پسته"],
      image: "/images/products/mini-birthday.jpg",
      imageAlt: "مینی کیک‌های رنگارنگ تولد",
    },
  ],
};

function ensureCatalogFile() {
  const dir = path.dirname(catalogPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(catalogPath)) {
    fs.writeFileSync(catalogPath, JSON.stringify(seedCatalog, null, 2), "utf8");
  }
}

export function readCatalog(): Catalog {
  ensureCatalogFile();
  const raw = fs.readFileSync(catalogPath, "utf8");
  return JSON.parse(raw) as Catalog;
}

export function writeCatalog(catalog: Catalog) {
  ensureCatalogFile();
  fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), "utf8");
}

export function getCategories(): CatalogCategory[] {
  return readCatalog().categories;
}

export function getFilterCategories() {
  return [{ id: "all", label: "همه", emoji: "✨" }, ...getCategories()];
}

export function getProducts(): Product[] {
  return readCatalog().products;
}

export function getProductBySlug(slug: string) {
  return getProducts().find((product) => product.slug === slug);
}

export function getPopularProducts(limit = 4) {
  return getProducts()
    .filter((product) => product.popular)
    .slice(0, limit);
}

export function getProductsByCategory(category?: string) {
  const products = getProducts();
  if (!category || category === "all") return products;
  return products.filter((product) => product.category === category);
}

export function getRelatedProducts(slug: string, limit = 3) {
  const products = getProducts();
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((product) => product.slug !== slug && product.category === current.category)
    .concat(products.filter((product) => product.slug !== slug))
    .filter(
      (product, index, array) =>
        array.findIndex((item) => item.slug === product.slug) === index
    )
    .slice(0, limit);
}

export function getCategoryLabel(id: string) {
  if (id === "all") return "همه";
  return getCategories().find((category) => category.id === id)?.label ?? id;
}
