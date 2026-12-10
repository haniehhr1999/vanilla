"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import {
  deletePost,
  getPostBySlug,
  savePost,
  type BlogPostInput,
} from "@/lib/blog";
import {
  getCommentById,
  readComments,
  writeComments,
} from "@/lib/comments";
import { readCatalog, writeCatalog } from "@/lib/catalog";
import { stripHtml } from "@/lib/html";
import { slugify } from "@/lib/slug";
import type { CommentStatus, SiteComment } from "@/types/comment";
import type { CatalogCategory, Product } from "@/types/product";

async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (!verifyAdminPassword(password)) {
    redirect("/admin/login?error=1");
  }

  await createAdminSession();
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

function parseTags(value: string) {
  return value
    .split(/[،,]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function parseIngredients(value: string) {
  return value
    .split(/[،,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function saveBlogPostAction(formData: FormData) {
  await requireAdmin();

  const previousSlug = String(formData.get("previousSlug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const cover = String(formData.get("cover") ?? "").trim();
  const coverAlt = String(formData.get("coverAlt") ?? "").trim();
  const tags = parseTags(String(formData.get("tags") ?? ""));
  const relatedProducts = parseTags(
    String(formData.get("relatedProducts") ?? "")
  );
  const content = String(formData.get("content") ?? "");

  if (!title || !description || !date || stripHtml(content).length < 10) {
    throw new Error("فیلدهای ضروری مقاله کامل نیست.");
  }

  const slug = slugify(slugInput || title);
  if (previousSlug !== slug) {
    const existing = getPostBySlug(slug);
    if (existing) {
      throw new Error("این اسلاگ قبلاً استفاده شده است.");
    }
  }

  const input: BlogPostInput = {
    slug,
    title,
    description,
    date,
    cover: cover || "/images/blog/birthday-guide.jpg",
    coverAlt: coverAlt || title,
    tags,
    relatedProducts,
    content,
  };

  savePost(input, previousSlug || undefined);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/blog/${previousSlug}`);
  }
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deleteBlogPostAction(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) return;
  deletePost(slug);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function addCategoryAction(formData: FormData) {
  await requireAdmin();
  const label = String(formData.get("label") ?? "").trim();
  const emoji = String(formData.get("emoji") ?? "🧁").trim() || "🧁";
  const idInput = String(formData.get("id") ?? "").trim();
  if (!label) return;

  const catalog = readCatalog();
  const id = slugify(idInput || label);
  if (catalog.categories.some((category) => category.id === id)) {
    throw new Error("این شناسه دسته قبلاً وجود دارد.");
  }

  catalog.categories.push({ id, label, emoji });
  writeCatalog(catalog);
  revalidatePath("/products");
  revalidatePath("/admin/catalog");
  redirect("/admin/catalog");
}

export async function updateCategoryAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const label = String(formData.get("label") ?? "").trim();
  const emoji = String(formData.get("emoji") ?? "🧁").trim() || "🧁";
  if (!id || !label) return;

  const catalog = readCatalog();
  catalog.categories = catalog.categories.map((category) =>
    category.id === id ? { ...category, label, emoji } : category
  );
  writeCatalog(catalog);
  revalidatePath("/products");
  revalidatePath("/admin/catalog");
  redirect("/admin/catalog");
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  const catalog = readCatalog();
  const remainingProducts = catalog.products.filter(
    (product) => product.category !== id
  );
  catalog.categories = catalog.categories.filter(
    (category) => category.id !== id
  );
  catalog.products = remainingProducts;
  writeCatalog(catalog);
  revalidatePath("/products");
  revalidatePath("/admin/catalog");
  redirect("/admin/catalog");
}

function productFromForm(formData: FormData): Product {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);
  const weight = String(formData.get("weight") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const imageAlt = String(formData.get("imageAlt") ?? "").trim();
  const ingredients = parseIngredients(
    String(formData.get("ingredients") ?? "")
  );
  const popular = formData.get("popular") === "on";

  if (!name || !category || !shortDescription || !description) {
    throw new Error("فیلدهای ضروری محصول کامل نیست.");
  }

  return {
    slug: slugify(slugInput || name),
    name,
    category,
    shortDescription,
    description,
    price: Number.isFinite(price) ? price : 0,
    weight: weight || "—",
    ingredients,
    popular,
    image: image || "/images/products/vanilla-dream.jpg",
    imageAlt: imageAlt || name,
  };
}

export async function saveProductAction(formData: FormData) {
  await requireAdmin();
  const previousSlug = String(formData.get("previousSlug") ?? "").trim();
  const product = productFromForm(formData);
  const catalog = readCatalog();

  if (!catalog.categories.some((category) => category.id === product.category)) {
    throw new Error("دسته انتخاب‌شده معتبر نیست.");
  }

  const existsElsewhere = catalog.products.some(
    (item) => item.slug === product.slug && item.slug !== previousSlug
  );
  if (existsElsewhere) {
    throw new Error("این اسلاگ محصول قبلاً استفاده شده است.");
  }

  if (previousSlug) {
    catalog.products = catalog.products.map((item) =>
      item.slug === previousSlug ? product : item
    );
  } else {
    catalog.products.unshift(product);
  }

  writeCatalog(catalog);
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);
  if (previousSlug && previousSlug !== product.slug) {
    revalidatePath(`/products/${previousSlug}`);
  }
  revalidatePath("/admin/catalog");
  redirect("/admin/catalog");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) return;

  const catalog = readCatalog();
  catalog.products = catalog.products.filter((product) => product.slug !== slug);
  writeCatalog(catalog);
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${slug}`);
  revalidatePath("/admin/catalog");
  redirect("/admin/catalog");
}

function revalidateCommentPaths(comment: SiteComment) {
  revalidatePath("/admin/comments");
  revalidatePath("/admin");
  if (comment.pageType === "blog" && comment.pageSlug) {
    revalidatePath(`/blog/${comment.pageSlug}`);
  }
}

export async function submitCommentAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  const pageType = String(formData.get("pageType") ?? "general").trim() as
    | "blog"
    | "general";
  const pageSlug = String(formData.get("pageSlug") ?? "").trim() || undefined;
  const pageTitle = String(formData.get("pageTitle") ?? "").trim() || undefined;

  if (!name || !text) {
    throw new Error("نام و متن نظر الزامی است.");
  }

  const comments = readComments();
  const comment: SiteComment = {
    id: `cmt-${Date.now()}`,
    name,
    text,
    pageType: pageType === "blog" ? "blog" : "general",
    pageSlug,
    pageTitle,
    createdAt: new Date().toISOString(),
    status: "pending",
    reply: null,
  };

  comments.unshift(comment);
  writeComments(comments);
  revalidatePath("/admin/comments");
  revalidatePath("/admin");

  if (pageType === "blog" && pageSlug) {
    redirect(`/blog/${pageSlug}?comment=pending`);
  }
  redirect("/?comment=pending");
}

export async function replyCommentAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const replyText = String(formData.get("reply") ?? "").trim();
  if (!id || !replyText) return;

  const comments = readComments();
  const next = comments.map((comment) => {
    if (comment.id !== id) return comment;
    return {
      ...comment,
      status: comment.status === "pending" ? ("approved" as const) : comment.status,
      reply: {
        text: replyText,
        createdAt: new Date().toISOString(),
      },
    };
  });
  writeComments(next);

  const updated = next.find((comment) => comment.id === id);
  if (updated) revalidateCommentPaths(updated);
  redirect("/admin/comments");
}

export async function updateCommentStatusAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim() as CommentStatus;
  if (!id || !["pending", "approved", "hidden"].includes(status)) return;

  const comments = readComments();
  const next = comments.map((comment) =>
    comment.id === id ? { ...comment, status } : comment
  );
  writeComments(next);

  const updated = next.find((comment) => comment.id === id);
  if (updated) revalidateCommentPaths(updated);
  redirect("/admin/comments");
}

export async function deleteCommentAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  const existing = getCommentById(id);
  const comments = readComments().filter((comment) => comment.id !== id);
  writeComments(comments);
  if (existing) revalidateCommentPaths(existing);
  redirect("/admin/comments");
}

export type { CatalogCategory, Product };
