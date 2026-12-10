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
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top_left,_rgba(240,216,214,0.45),_transparent_42%),_radial-gradient(ellipse_at_bottom_right,_rgba(213,184,155,0.28),_transparent_40%),_var(--vanilla)]">
      {children}
    </div>
  );
}
