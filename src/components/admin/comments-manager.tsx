import Link from "next/link";
import {
  deleteCommentAction,
  replyCommentAction,
  updateCommentStatusAction,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { formatBlogDate } from "@/lib/date";
import type { SiteComment } from "@/types/comment";
import { cn } from "@/lib/utils";

const statusLabel: Record<SiteComment["status"], string> = {
  pending: "در انتظار",
  approved: "تأییدشده",
  hidden: "مخفی",
};

type CommentsManagerProps = {
  comments: SiteComment[];
};

export function CommentsManager({ comments }: CommentsManagerProps) {
  const pendingCount = comments.filter((item) => item.status === "pending")
    .length;

  return (
    <div className="space-y-6">
      <div className="rounded-[1.5rem] border border-chocolate/10 bg-white/75 p-5 shadow-sm sm:p-6">
        <p className="text-sm text-chocolate/60">
          نظرات مردم را ببینید، پاسخ بدهید و وضعیت نمایش را مشخص کنید.
        </p>
        <p className="mt-1 text-sm text-chocolate/45">
          {comments.length.toLocaleString("fa-IR")} نظر ·{" "}
          {pendingCount.toLocaleString("fa-IR")} در انتظار بررسی
        </p>
      </div>

      {comments.length === 0 ? (
        <p className="rounded-[1.5rem] border border-dashed border-chocolate/15 bg-blush/30 px-6 py-12 text-center text-chocolate/70">
          هنوز نظری ثبت نشده است.
        </p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-[1.5rem] border border-chocolate/10 bg-white/85 p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-chocolate">{comment.name}</p>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs",
                        comment.status === "pending" && "bg-caramel/40 text-chocolate",
                        comment.status === "approved" &&
                          "bg-pistachio/40 text-chocolate",
                        comment.status === "hidden" && "bg-blush text-chocolate/70"
                      )}
                    >
                      {statusLabel[comment.status]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-chocolate/50">
                    {formatBlogDate(comment.createdAt.slice(0, 10))}
                    {comment.pageTitle ? ` · ${comment.pageTitle}` : ""}
                  </p>
                  {comment.pageType === "blog" && comment.pageSlug ? (
                    <Link
                      href={`/blog/${comment.pageSlug}`}
                      target="_blank"
                      className="mt-1 inline-block text-xs text-chocolate/55 underline-offset-2 hover:underline"
                    >
                      /blog/{comment.pageSlug}
                    </Link>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-2">
                  {comment.status !== "approved" ? (
                    <form action={updateCommentStatusAction}>
                      <input type="hidden" name="id" value={comment.id} />
                      <input type="hidden" name="status" value="approved" />
                      <Button type="submit" size="sm" variant="secondary">
                        تأیید
                      </Button>
                    </form>
                  ) : null}
                  {comment.status !== "hidden" ? (
                    <form action={updateCommentStatusAction}>
                      <input type="hidden" name="id" value={comment.id} />
                      <input type="hidden" name="status" value="hidden" />
                      <Button type="submit" size="sm" variant="outline">
                        مخفی
                      </Button>
                    </form>
                  ) : null}
                  <form action={deleteCommentAction}>
                    <input type="hidden" name="id" value={comment.id} />
                    <Button type="submit" size="sm" variant="ghost">
                      حذف
                    </Button>
                  </form>
                </div>
              </div>

              <p className="mt-4 rounded-2xl bg-blush/35 px-4 py-3 text-sm leading-7 text-chocolate/80">
                {comment.text}
              </p>

              {comment.reply?.text ? (
                <div className="mt-3 rounded-2xl border border-chocolate/10 bg-vanilla/70 px-4 py-3">
                  <p className="text-xs font-medium text-chocolate/55">
                    پاسخ فعلی
                  </p>
                  <p className="mt-1 text-sm leading-7 text-chocolate/80">
                    {comment.reply.text}
                  </p>
                </div>
              ) : null}

              <form action={replyCommentAction} className="mt-4 space-y-3">
                <input type="hidden" name="id" value={comment.id} />
                <label className="block space-y-2">
                  <span className="text-sm text-chocolate/70">
                    {comment.reply?.text ? "ویرایش پاسخ" : "پاسخ به این نظر"}
                  </span>
                  <textarea
                    name="reply"
                    required
                    rows={3}
                    defaultValue={comment.reply?.text ?? ""}
                    placeholder="پاسخ خود را بنویسید..."
                    className="w-full rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 py-3 text-sm outline-none ring-caramel focus:ring-2"
                  />
                </label>
                <Button type="submit" size="sm">
                  {comment.reply?.text ? "به‌روزرسانی پاسخ" : "ارسال پاسخ"}
                </Button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
