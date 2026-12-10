<div align="center">

# VANILLA

### وانیلا — شیرینی لحظه‌های دوست‌داشتنی

سایت کیک و شیرینی خانگی با منوی محصولات، مجله آموزشی،  
و پنل مدیریت حرفه‌ای برای محتوا، کاتالوگ و نظرات.

[![CI](https://github.com/haniehhr1999/vanilla/actions/workflows/ci.yml/badge.svg)](https://github.com/haniehhr1999/vanilla/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

[دموی محلی](#-اجرای-محلی) · [پنل ادمین](#-پنل-مدیریت) · [CI/CD](#-cicd)

</div>

---

## درباره پروژه

**وانیلا** یک وب‌سایت فروشگاهی–محتوایی برای سفارش کیک خانگی است:

- تجربه کاربری فارسی و RTL
- صفحه اصلی با هیرو تمام‌عرض
- کاتالوگ محصولات با دسته‌بندی پویا
- مجله مقالات با ادیتور TipTap
- سیستم نظرات کاربران + پاسخ ادمین
- پنل مدیریت محافظت‌شده با رمز

---

## امکانات

| بخش | توضیح |
| --- | --- |
| **فروشگاه** | دسته‌ها و محصولات قابل مدیریت از پنل |
| **مقالات** | نوشتن با TipTap (هدینگ، رنگ، لینک، تصویر داخل متن) |
| **نظرات** | ثبت نظر روی مقاله، تأیید / مخفی / پاسخ در ادمین |
| **سئو** | متادیتا، Sitemap، robots، JSON-LD |
| **ادمین** | سایدبار، داشبورد، بلاگ، نظرات، کاتالوگ |

---

## استک فنی

```text
Next.js 16  ·  React 19  ·  TypeScript  ·  Tailwind CSS 4
TipTap      ·  Motion     ·  MDX/HTML     ·  GitHub Actions
```

---

## اجرای محلی

### پیش‌نیاز

- Node.js **20+** (پیشنهادی: 22)
- npm

### نصب و اجرا

```bash
git clone https://github.com/haniehhr1999/vanilla.git
cd vanilla
npm install
npm run dev
```

سایت روی [http://localhost:3000](http://localhost:3000) باز می‌شود.

### اسکریپت‌ها

| دستور | کار |
| --- | --- |
| `npm run dev` | سرور توسعه |
| `npm run lint` | بررسی ESLint |
| `npm run build` | بیلد پروداکشن |
| `npm start` | اجرای بیلد |

---

## پنل مدیریت

آدرس ورود:

```text
http://localhost:3000/admin
```

| مورد | مقدار پیش‌فرض |
| --- | --- |
| رمز عبور | `571214` |
| مسیرها | داشبورد · مقالات · نظرات · دسته‌ها و محصولات |

> برای پروداکشن حتماً رمز را با متغیر محیطی عوض کنید.

### متغیرهای محیطی (اختیاری)

فایل `.env.local` بسازید:

```env
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=a-long-random-secret
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## ساختار پروژه

```text
src/
├── app/
│   ├── (site)/          # صفحات عمومی سایت
│   ├── admin/           # پنل مدیریت
│   └── api/             # API آپلود تصویر ادمین
├── components/          # UI سایت و ادمین
├── lib/                 # کاتالوگ، بلاگ، نظرات، احراز هویت
└── types/               # تایپ‌ها
content/blog/            # فایل‌های مقالات
data/                    # catalog.json و comments.json
public/images/           # تصاویر محصولات و بلاگ
.github/workflows/ci.yml # پایپ‌لاین CI/CD
```

---

## CI/CD

پایپ‌لاین روی **GitHub Actions** است و از README با بج وضعیت به آن وصل شده.

### چه زمانی اجرا می‌شود؟

- هر `push` روی `master` / `main`
- هر Pull Request به این برنچ‌ها
- اجرای دستی از تب Actions (`workflow_dispatch`)

### مراحل CI

1. Checkout کد
2. نصب وابستگی‌ها با `npm ci`
3. `npm run lint`
4. `npm run build`

اگر بیلد سبز باشد، وضعیت بج CI در بالای همین README سبز می‌ماند:

[![CI](https://github.com/haniehhr1999/vanilla/actions/workflows/ci.yml/badge.svg)](https://github.com/haniehhr1999/vanilla/actions/workflows/ci.yml)

### Continuous Deployment

برای دیپلوی خودکار پروداکشن:

1. ریپو را به [Vercel](https://vercel.com) وصل کنید
2. هر push موفق به `master` → دیپلوی production
3. CI گیت‌هاب کیفیت کد را قبل از دیپلوی تضمین می‌کند

> Secrets اختیاری در GitHub: `ADMIN_PASSWORD` و `ADMIN_SESSION_SECRET`  
> اگر ست نشوند، CI با مقدار placeholder بیلد می‌گیرد.

---

## جریان کار پیشنهادی

```text
feature branch  →  Pull Request  →  CI (lint + build)
                                      ↓
                                   merge to master
                                      ↓
                              Vercel production deploy
```

---

## لایسنس

پروژه خصوصی وانیلا — استفاده تجاری متعلق به صاحب پروژه است.

---

<div align="center">

ساخته‌شده با علاقه برای لحظه‌های شیرین 🍰

</div>
