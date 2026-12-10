import { toDisplayHtml } from "@/lib/blog-content";
import { cn } from "@/lib/utils";

type ArticleContentProps = {
  content: string;
  className?: string;
};

export function ArticleContent({ content, className }: ArticleContentProps) {
  const html = toDisplayHtml(content);

  return (
    <div
      className={cn(
        "article-content mt-10 max-w-none text-justify text-chocolate/80",
        "[&_a]:font-bold [&_a]:text-chocolate hover:[&_a]:underline",
        "[&_blockquote]:my-4 [&_blockquote]:rounded-e-lg [&_blockquote]:border-s-4 [&_blockquote]:border-caramel [&_blockquote]:bg-blush/50 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:not-italic",
        "[&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-medium [&_h1]:text-chocolate",
        "[&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-chocolate",
        "[&_h3]:mb-3 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-chocolate",
        "[&_h4]:mb-2 [&_h4]:mt-4 [&_h4]:text-base [&_h4]:font-medium [&_h4]:text-chocolate",
        "[&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl",
        "[&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:ps-5",
        "[&_p]:mb-4 [&_p]:leading-8",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:ps-5",
        "[&_hr]:my-8 [&_hr]:border-chocolate/15",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
