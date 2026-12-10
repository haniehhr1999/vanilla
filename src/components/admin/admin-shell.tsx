"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Newspaper,
  X,
} from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  {
    href: "/admin",
    label: "داشبورد",
    description: "نمای کلی",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/blog",
    label: "مقالات",
    description: "نوشتن و ویرایش",
    icon: Newspaper,
  },
  {
    href: "/admin/comments",
    label: "نظرات",
    description: "مشاهده و پاسخ",
    icon: MessageCircle,
  },
  {
    href: "/admin/catalog",
    label: "دسته‌ها و محصولات",
    description: "منوی فروشگاه",
    icon: FolderOpen,
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname.startsWith(href);
}

function pageTitle(pathname: string) {
  if (pathname.startsWith("/admin/blog/new")) return "مقاله جدید";
  if (pathname.startsWith("/admin/blog/") && pathname !== "/admin/blog") {
    return "ویرایش مقاله";
  }
  if (pathname.startsWith("/admin/blog")) return "مقالات";
  if (pathname.startsWith("/admin/comments")) return "نظرات";
  if (pathname.startsWith("/admin/catalog")) return "دسته‌ها و محصولات";
  return "داشبورد";
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const title = pageTitle(pathname);

  return (
    <div className="min-h-full lg:flex">
      {open ? (
        <button
          type="button"
          aria-label="بستن منو"
          className="fixed inset-0 z-40 bg-chocolate/35 backdrop-blur-[2px] lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[17.5rem] flex-col border-l border-chocolate/10 bg-[#4a3228] text-vanilla shadow-xl transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="border-b border-vanilla/10 px-5 py-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-2xl tracking-[0.18em] text-caramel">
                VANILLA
              </p>
              <p className="mt-2 text-sm text-vanilla/70">پنل مدیریت وانیلا</p>
            </div>
            <button
              type="button"
              className="rounded-xl p-2 text-vanilla/70 hover:bg-vanilla/10 lg:hidden"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 p-3" aria-label="منوی ادمین">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3.5 py-3 transition-colors",
                  active
                    ? "bg-vanilla text-chocolate shadow-sm"
                    : "text-vanilla/85 hover:bg-vanilla/10 hover:text-vanilla"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    active ? "bg-blush/80" : "bg-vanilla/10"
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{link.label}</span>
                  <span
                    className={cn(
                      "mt-0.5 block text-xs",
                      active ? "text-chocolate/55" : "text-vanilla/50"
                    )}
                  >
                    {link.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-vanilla/10 p-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm text-vanilla/80 transition-colors hover:bg-vanilla/10 hover:text-vanilla"
          >
            <ExternalLink className="size-4" />
            مشاهده سایت
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm text-vanilla/80 transition-colors hover:bg-vanilla/10 hover:text-vanilla"
            >
              <LogOut className="size-4" />
              خروج از پنل
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-chocolate/10 bg-vanilla/85 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-xl border border-chocolate/15 bg-white/70 p-2 text-chocolate lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="باز کردن منو"
              >
                <Menu className="size-5" />
              </button>
              <div>
                <p className="text-xs text-chocolate/50">پنل مدیریت</p>
                <h1 className="text-lg font-medium text-chocolate sm:text-xl">
                  {title}
                </h1>
              </div>
            </div>
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link href="/" target="_blank">
                مشاهده سایت
              </Link>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
