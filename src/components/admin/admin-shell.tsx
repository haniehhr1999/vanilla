"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/blog", label: "مقالات" },
  { href: "/admin/catalog", label: "دسته‌ها و محصولات" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="container-page py-8 sm:py-10">
      <header className="mb-8 flex flex-col gap-4 border-b border-chocolate/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-chocolate/55">وانیلا</p>
          <h1 className="text-2xl font-medium text-chocolate sm:text-3xl">
            پنل مدیریت
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/" target="_blank">
              مشاهده سایت
            </Link>
          </Button>
          <form action={logoutAction}>
            <Button type="submit" variant="ghost" size="sm">
              خروج
            </Button>
          </form>
        </div>
      </header>

      <nav className="mb-8 flex flex-wrap gap-2" aria-label="منوی ادمین">
        {links.map((link) => {
          const active =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-2xl border px-4 py-2 text-sm transition-colors",
                active
                  ? "border-chocolate bg-chocolate text-vanilla"
                  : "border-chocolate/15 bg-white/50 text-chocolate hover:bg-blush/60"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {children}
    </div>
  );
}
