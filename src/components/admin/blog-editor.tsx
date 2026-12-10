import { deleteBlogPostAction, saveBlogPostAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/types/blog";

type BlogEditorProps = {
  post?: BlogPost | null;
};

export function BlogEditor({
  post,
  defaultDate = "",
}: BlogEditorProps & { defaultDate?: string }) {
  return (
    <div className="space-y-6">
      <form action={saveBlogPostAction} className="space-y-5">
        {post ? (
          <input type="hidden" name="previousSlug" value={post.slug} />
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="عنوان مقاله"
            name="title"
            defaultValue={post?.title}
            required
          />
          <Field
            label="اسلاگ (برای آدرس صفحه)"
            name="slug"
            defaultValue={post?.slug}
            placeholder="birthday-cake-guide"
          />
        </div>

        <Field
          label="خلاصه کوتاه"
          name="description"
          defaultValue={post?.description}
          required
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="تاریخ انتشار"
            name="date"
            type="date"
            defaultValue={post?.date ?? defaultDate}
            required
          />
          <Field
            label="برچسب‌ها (با ویرگول)"
            name="tags"
            defaultValue={post?.tags?.join("، ")}
            placeholder="کیک تولد، راهنما"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="آدرس تصویر کاور"
            name="cover"
            defaultValue={post?.cover}
            placeholder="/images/blog/..."
          />
          <Field
            label="متن جایگزین تصویر"
            name="coverAlt"
            defaultValue={post?.coverAlt}
          />
        </div>

        <Field
          label="محصولات مرتبط (اسلاگ‌ها با ویرگول)"
          name="relatedProducts"
          defaultValue={post?.relatedProducts?.join("، ")}
          placeholder="vanilla-dream-birthday"
        />

        <label className="block space-y-2">
          <span className="text-sm text-chocolate/70">متن مقاله (Markdown)</span>
          <textarea
            name="content"
            required
            defaultValue={post?.content}
            rows={18}
            className="w-full rounded-2xl border border-chocolate/15 bg-white/80 px-4 py-3 font-mono text-sm leading-7 text-chocolate outline-none ring-caramel focus:ring-2"
            placeholder={"## عنوان بخش\n\nمتن مقاله را اینجا بنویسید..."}
          />
        </label>

        <Button type="submit" size="lg">
          {post ? "ذخیره تغییرات" : "انتشار مقاله"}
        </Button>
      </form>

      {post ? (
        <form action={deleteBlogPostAction}>
          <input type="hidden" name="slug" value={post.slug} />
          <Button type="submit" variant="outline">
            حذف مقاله
          </Button>
        </form>
      ) : null}
    </div>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-chocolate/70">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="h-11 w-full rounded-2xl border border-chocolate/15 bg-white/80 px-4 text-chocolate outline-none ring-caramel focus:ring-2"
      />
    </label>
  );
}
