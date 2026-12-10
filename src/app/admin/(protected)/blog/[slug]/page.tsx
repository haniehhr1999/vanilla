import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/admin/blog-editor";
import { toEditorHtml } from "@/lib/blog-content";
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
    <div className="space-y-4">
      <p className="text-sm text-chocolate/55">/blog/{post.slug}</p>
      <div className="rounded-[1.75rem] border border-chocolate/10 bg-white/85 p-5 shadow-sm sm:p-8">
        <BlogEditor post={post} initialContent={toEditorHtml(post.content)} />
      </div>
    </div>
  );
}
