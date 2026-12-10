import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پنل مدیریت",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,_rgba(240,216,214,0.55),_transparent_45%),_var(--vanilla)]">
      {children}
    </div>
  );
}
