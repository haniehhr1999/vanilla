import Link from "next/link";
import {
  ArrowLeft,
  FolderOpen,
  MessageCircle,
  Newspaper,
  Package,
} from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { getCategories, getProducts } from "@/lib/catalog";
import { getAllComments, getPendingCommentsCount } from "@/lib/comments";

export default function AdminDashboardPage() {
  const posts = getAllPosts();
  const categories = getCategories();
  const products = getProducts();
  const comments = getAllComments();
  const pendingComments = getPendingCommentsCount();

  const cards = [
    {
      href: "/admin/blog",
      title: "مقالات",
      value: posts.length,
      description: "نوشتن، ویرایش و حذف مقاله",
      icon: Newspaper,
    },
    {
      href: "/admin/comments",
      title: "نظرات",
      value: comments.length,
      description:
        pendingComments > 0
          ? `${pendingComments.toLocaleString("fa-IR")} نظر در انتظار بررسی`
          : "مشاهده و پاسخ به نظرات",
      icon: MessageCircle,
    },
    {
      href: "/admin/catalog",
      title: "دسته‌بندی‌ها",
      value: categories.length,
      description: "افزایش یا کاهش دسته‌های سایت",
      icon: FolderOpen,
    },
    {
      href: "/admin/catalog",
      title: "محصولات",
      value: products.length,
      description: "افزودن، ویرایش و حذف محصول",
      icon: Package,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[1.75rem] border border-chocolate/10 bg-gradient-to-l from-[#4a3228] to-[#6a4a3c] p-6 text-vanilla shadow-sm sm:p-8">
        <p className="text-sm text-caramel">خوش آمدید</p>
        <h2 className="mt-2 text-2xl font-medium sm:text-3xl">
          مدیریت محتوای وانیلا
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-vanilla/75 sm:text-base">
          از سایدبار به مقالات، نظرات، دسته‌بندی‌ها و محصولات بروید و محتوای سایت
          را به‌روز نگه دارید.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/admin/blog/new"
            className="inline-flex items-center gap-2 rounded-2xl bg-vanilla px-5 py-3 text-sm font-medium text-chocolate transition-opacity hover:opacity-90"
          >
            نوشتن مقاله جدید
            <ArrowLeft className="size-4" />
          </Link>
          <Link
            href="/admin/comments"
            className="inline-flex items-center rounded-2xl border border-vanilla/25 px-5 py-3 text-sm text-vanilla transition-colors hover:bg-vanilla/10"
          >
            مدیریت نظرات
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-[1.5rem] border border-chocolate/10 bg-white/80 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-caramel/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-blush/70 text-chocolate transition-colors group-hover:bg-caramel/40">
                  <Icon className="size-5" />
                </span>
                <span className="text-3xl font-medium text-chocolate">
                  {card.value.toLocaleString("fa-IR")}
                </span>
              </div>
              <p className="mt-4 font-medium text-chocolate">{card.title}</p>
              <p className="mt-1 text-sm text-chocolate/60">{card.description}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
