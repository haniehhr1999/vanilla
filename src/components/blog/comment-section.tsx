import { submitCommentAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { formatBlogDate } from "@/lib/date";
import type { SiteComment } from "@/types/comment";

type CommentSectionProps = {
  pageType: "blog" | "general";
  pageSlug?: string;
  pageTitle?: string;
  comments: SiteComment[];
  pendingNotice?: boolean;
};

export function CommentSection({
  pageType,
  pageSlug,
  pageTitle,
  comments,
  pendingNotice = false,
}: CommentSectionProps) {
  return (
    <section className="mt-16 border-t border-chocolate/10 pt-12">
      <h2 className="text-2xl font-medium text-chocolate">نظرات</h2>
      <p className="mt-2 text-sm text-chocolate/60">
        سوال یا نظرتان را بنویسید؛ پاسخ وانیلا همین‌جا نمایش داده می‌شود.
      </p>

      {pendingNotice ? (
        <p className="mt-4 rounded-2xl bg-blush/60 px-4 py-3 text-sm text-chocolate">
          نظرتان ثبت شد و پس از بررسی نمایش داده می‌شود.
        </p>
      ) : null}

      <form
        action={submitCommentAction}
        className="mt-6 space-y-4 rounded-[1.75rem] border border-chocolate/10 bg-white/70 p-5 sm:p-6"
      >
        <input type="hidden" name="pageType" value={pageType} />
        {pageSlug ? <input type="hidden" name="pageSlug" value={pageSlug} /> : null}
        {pageTitle ? (
          <input type="hidden" name="pageTitle" value={pageTitle} />
        ) : null}

        <label className="block space-y-2">
          <span className="text-sm text-chocolate/70">نام</span>
          <input
            name="name"
            required
            className="h-11 w-full rounded-2xl border border-chocolate/15 bg-vanilla/80 px-4 outline-none ring-caramel focus:ring-2"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm text-chocolate/70">نظر شما</span>
          <textarea
            name="text"
            required
            rows={4}
            className="w-full rounded-2xl border border-chocolate/15 bg-vanilla/80 px-4 py-3 outline-none ring-caramel focus:ring-2"
          />
        </label>

        <Button type="submit">ارسال نظر</Button>
      </form>

      <ul className="mt-8 space-y-4">
        {comments.length === 0 ? (
          <li className="rounded-[1.5rem] bg-blush/35 px-5 py-8 text-sm text-chocolate/65">
            هنوز نظری ثبت نشده است. اولین نفر باشید.
          </li>
        ) : (
          comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-[1.5rem] border border-chocolate/10 bg-white/70 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-chocolate">{comment.name}</p>
                <p className="text-xs text-chocolate/45">
                  {formatBlogDate(comment.createdAt.slice(0, 10))}
                </p>
              </div>
              <p className="mt-3 text-sm leading-7 text-chocolate/75">
                {comment.text}
              </p>
              {comment.reply?.text ? (
                <div className="mt-4 rounded-2xl bg-blush/50 px-4 py-3">
                  <p className="text-xs font-medium text-chocolate/55">
                    پاسخ وانیلا
                  </p>
                  <p className="mt-1.5 text-sm leading-7 text-chocolate/80">
                    {comment.reply.text}
                  </p>
                </div>
              ) : null}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
