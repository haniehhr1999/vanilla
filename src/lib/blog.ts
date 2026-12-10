import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { stripHtml } from "@/lib/html";
import type { BlogPost } from "@/types/blog";

export type { BlogPost } from "@/types/blog";

const blogDirectory = path.join(process.cwd(), "content/blog");

function ensureBlogDir() {
  if (!fs.existsSync(blogDirectory)) {
    fs.mkdirSync(blogDirectory, { recursive: true });
  }
}

export function getPostSlugs() {
  ensureBlogDir();
  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(blogDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const stats = readingTime(stripHtml(content) || content);

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    cover: data.cover,
    coverAlt: data.coverAlt,
    tags: data.tags ?? [],
    relatedProducts: data.relatedProducts ?? [],
    content,
    readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
  };
}

export function getAllPosts(): BlogPost[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => Boolean(post))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export type BlogPostInput = {
  slug: string;
  title: string;
  description: string;
  date: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  relatedProducts?: string[];
  content: string;
};

export function savePost(input: BlogPostInput, previousSlug?: string) {
  ensureBlogDir();

  if (previousSlug && previousSlug !== input.slug) {
    const previousPath = path.join(blogDirectory, `${previousSlug}.mdx`);
    if (fs.existsSync(previousPath)) {
      fs.unlinkSync(previousPath);
    }
  }

  const frontmatter = {
    title: input.title,
    description: input.description,
    date: input.date,
    cover: input.cover,
    coverAlt: input.coverAlt,
    tags: input.tags,
    relatedProducts: input.relatedProducts ?? [],
  };

  const fileContents = matter.stringify(input.content.trim() + "\n", frontmatter);
  fs.writeFileSync(
    path.join(blogDirectory, `${input.slug}.mdx`),
    fileContents,
    "utf8"
  );
}

export function deletePost(slug: string) {
  const fullPath = path.join(blogDirectory, `${slug}.mdx`);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}
