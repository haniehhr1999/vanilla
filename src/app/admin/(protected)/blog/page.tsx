import Link from "next/link";
import { Plus } from "lucide-react";
import { deleteBlogPostAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/date";

export default function AdminBlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-[1.5rem] border border-chocolate/10 bg-white/75 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-sm text-chocolate/60">
            مقاله بنویسید، ویرایش کنید یا حذف کنید.
          </p>
          <p className="mt-1 text-sm text-chocolate/45">
            {posts.length.toLocaleString("fa-IR")} مقاله منتشرشده
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/new">
            <Plus className="size-4" />
            مقاله جدید
          </Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-[1.5rem] border border-dashed border-chocolate/15 bg-blush/30 px-6 py-12 text-center text-chocolate/70">
          هنوز مقاله‌ای ثبت نشده است.
        </p>
      ) : (
        <ul className="overflow-hidden rounded-[1.5rem] border border-chocolate/10 bg-white/80 shadow-sm">
          {posts.map((post, index) => (
            <li
              key={post.slug}
              className={
                index === 0
                  ? "flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                  : "flex flex-col gap-3 border-t border-chocolate/10 p-5 sm:flex-row sm:items-center sm:justify-between"
              }
            >
              <div className="min-w-0">
                <p className="font-medium text-chocolate">{post.title}</p>
                <p className="mt-1 truncate text-sm text-chocolate/50">
                  {formatBlogDate(post.date)} · /blog/{post.slug}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/blog/${post.slug}`}>ویرایش</Link>
                </Button>
                <form action={deleteBlogPostAction}>
                  <input type="hidden" name="slug" value={post.slug} />
                  <Button type="submit" variant="ghost" size="sm">
                    حذف
                  </Button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
