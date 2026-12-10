import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { getCategories, getProducts } from "@/lib/catalog";

export default function AdminDashboardPage() {
  const posts = getAllPosts();
  const categories = getCategories();
  const products = getProducts();

  const cards = [
    {
      href: "/admin/blog",
      title: "مقالات",
      value: posts.length,
      description: "نوشتن، ویرایش و حذف مقاله",
    },
    {
      href: "/admin/catalog",
      title: "دسته‌بندی‌ها",
      value: categories.length,
      description: "افزایش یا کاهش دسته‌های سایت",
    },
    {
      href: "/admin/catalog",
      title: "محصولات",
      value: products.length,
      description: "افزودن، ویرایش و حذف محصول",
    },
  ];

  return (
    <div className="space-y-8">
      <p className="max-w-2xl text-base leading-8 text-chocolate/70">
        از اینجا محتوای سایت وانیلا را مدیریت کنید: مقالات بلاگ، دسته‌بندی‌ها و
        محصولات هر دسته.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="rounded-[1.75rem] border border-chocolate/10 bg-white/70 p-6 transition-colors hover:bg-blush/40"
          >
            <p className="text-sm text-chocolate/55">{card.title}</p>
            <p className="mt-3 text-3xl font-medium text-chocolate">
              {card.value.toLocaleString("fa-IR")}
            </p>
            <p className="mt-2 text-sm text-chocolate/65">{card.description}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/admin/blog/new"
          className="rounded-2xl bg-chocolate px-5 py-4 text-center text-vanilla transition-opacity hover:opacity-90"
        >
          نوشتن مقاله جدید
        </Link>
        <Link
          href="/admin/catalog"
          className="rounded-2xl border border-chocolate/20 bg-white/60 px-5 py-4 text-center text-chocolate transition-colors hover:bg-blush/50"
        >
          مدیریت دسته‌ها و محصولات
        </Link>
      </div>
    </div>
  );
}
