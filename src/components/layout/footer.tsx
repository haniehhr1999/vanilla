import Link from "next/link";
import { Camera, Phone, MapPin } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-chocolate/10 bg-chocolate text-vanilla">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-[0.18em] text-caramel">
            {siteConfig.nameEn}
          </p>
          <p className="mt-2 text-sm text-vanilla/80">{siteConfig.slogan}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-vanilla/65">
            کیک و شیرینی خانگی با مواد تازه، برای لحظه‌هایی که قرار است به خاطره‌های
            شیرین تبدیل شوند.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-medium text-caramel">دسترسی سریع</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-vanilla/75 transition-colors hover:text-vanilla"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-medium text-caramel">تماس و ارسال</h2>
          <ul className="mt-4 space-y-3 text-sm text-vanilla/75">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-caramel" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-vanilla">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-caramel" />
              <span>{siteConfig.deliveryArea}</span>
            </li>
            <li className="flex items-start gap-2">
              <Camera className="mt-0.5 size-4 shrink-0 text-caramel" />
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-vanilla"
              >
                اینستاگرام وانیلا
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-vanilla/10 py-4 text-center text-xs text-vanilla/50">
        © ۱۴۰۴ / ۲۰۲۶ {siteConfig.name} — همه حقوق محفوظ است
      </div>
    </footer>
  );
}
