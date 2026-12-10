import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/admin/blog-editor";
import { getPostBySlug } from "@/lib/blog";

type EditBlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EditBlogPostPage({
  params,
}: EditBlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-medium text-chocolate">ویرایش مقاله</h2>
        <p className="mt-1 text-sm text-chocolate/60">/blog/{post.slug}</p>
      </div>
      <div className="rounded-[1.75rem] border border-chocolate/10 bg-white/70 p-5 sm:p-8">
        <BlogEditor post={post} />
      </div>
    </div>
  );
}
