import { Suspense } from "react";
import { connection } from "next/server";
import { BlogEditor } from "@/components/admin/blog-editor";

async function NewBlogEditor() {
  await connection();
  const defaultDate = new Date().toISOString().slice(0, 10);
  return <BlogEditor defaultDate={defaultDate} initialContent="" />;
}

export default function NewBlogPostPage() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-chocolate/60">
        با ادیتور حرفه‌ای مقاله بنویسید؛ هدینگ، رنگ، لینک و تصویر داخل متن پشتیبانی
        می‌شود.
      </p>
      <div className="rounded-[1.75rem] border border-chocolate/10 bg-white/85 p-5 shadow-sm sm:p-8">
        <Suspense
          fallback={
            <p className="text-chocolate/60">در حال آماده‌سازی فرم...</p>
          }
        >
          <NewBlogEditor />
        </Suspense>
      </div>
    </div>
  );
}
