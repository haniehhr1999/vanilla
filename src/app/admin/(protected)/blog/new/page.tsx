import { Suspense } from "react";
import { connection } from "next/server";
import { BlogEditor } from "@/components/admin/blog-editor";

async function NewBlogEditor() {
  await connection();
  const defaultDate = new Date().toISOString().slice(0, 10);
  return <BlogEditor defaultDate={defaultDate} />;
}

export default function NewBlogPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-medium text-chocolate">نوشتن مقاله جدید</h2>
        <p className="mt-1 text-sm text-chocolate/60">
          عنوان، خلاصه و متن Markdown را وارد کنید.
        </p>
      </div>
      <div className="rounded-[1.75rem] border border-chocolate/10 bg-white/70 p-5 sm:p-8">
        <Suspense fallback={<p className="text-chocolate/60">در حال آماده‌سازی فرم...</p>}>
          <NewBlogEditor />
        </Suspense>
      </div>
    </div>
  );
}
