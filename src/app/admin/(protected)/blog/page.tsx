import Link from "next/link";
import { deleteBlogPostAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/date";

export default function AdminBlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-medium text-chocolate">مقالات بلاگ</h2>
          <p className="mt-1 text-sm text-chocolate/60">
            مثل یک پنل محتوا، مقاله بنویسید و منتشر کنید.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/new">مقاله جدید</Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-[1.5rem] bg-blush/40 px-6 py-10 text-chocolate/70">
          هنوز مقاله‌ای ثبت نشده است.
        </p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="flex flex-col gap-3 rounded-[1.5rem] border border-chocolate/10 bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-chocolate">{post.title}</p>
                <p className="mt-1 text-sm text-chocolate/55">
                  {formatBlogDate(post.date)} · /blog/{post.slug}
                </p>
              </div>
              <div className="flex gap-2">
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
