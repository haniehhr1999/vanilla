import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-6xl tracking-[0.2em] text-caramel">404</p>
      <h1 className="mt-6 text-2xl font-medium text-chocolate sm:text-3xl">
        این صفحه مثل یک برش گم‌شده است
      </h1>
      <p className="mt-3 max-w-md text-base leading-8 text-chocolate/65">
        آدرسی که وارد کردید در {siteConfig.name} پیدا نشد. می‌توانید به صفحه اصلی
        برگردید یا محصولات را ببینید.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/">بازگشت به خانه</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/products">مشاهده محصولات</Link>
        </Button>
      </div>
    </div>
  );
}
