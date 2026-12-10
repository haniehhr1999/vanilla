import type { Metadata } from "next";
import { Suspense } from "react";
import { loginAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "ورود به پنل",
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

async function LoginForm({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const hasError = params.error === "1";
  const next = params.next?.startsWith("/admin") ? params.next : "/admin";

  return (
    <form action={loginAction} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      <label className="block space-y-2">
        <span className="text-sm text-chocolate/70">رمز عبور</span>
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          className="h-12 w-full rounded-2xl border border-chocolate/15 bg-vanilla/80 px-4 text-chocolate outline-none ring-caramel focus:ring-2"
        />
      </label>

      {hasError ? (
        <p className="rounded-2xl bg-blush/70 px-4 py-3 text-sm text-chocolate">
          رمز عبور اشتباه است.
        </p>
      ) : null}

      <Button type="submit" className="w-full" size="lg">
        ورود به پنل
      </Button>
    </form>
  );
}

export default function AdminLoginPage({ searchParams }: LoginPageProps) {
  return (
    <div className="flex min-h-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-[2rem] border border-chocolate/10 bg-white/70 p-8 shadow-sm backdrop-blur">
        <p className="text-sm text-chocolate/55">وانیلا</p>
        <h1 className="mt-2 text-3xl font-medium text-chocolate">ورود ادمین</h1>
        <p className="mt-3 text-sm leading-7 text-chocolate/65">
          برای مدیریت مقالات، دسته‌بندی‌ها و محصولات رمز عبور را وارد کنید.
        </p>

        <Suspense fallback={<p className="mt-8 text-chocolate/60">در حال بارگذاری...</p>}>
          <LoginForm searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
