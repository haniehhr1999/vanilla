import "server-only";
import fs from "fs";
import path from "path";
import type { SiteComment } from "@/types/comment";

const commentsPath = path.join(process.cwd(), "data", "comments.json");

const seedComments: SiteComment[] = [
  {
    id: "cmt-seed-1",
    name: "سارا م.",
    text: "راهنمای وزن کیک خیلی کمکم کرد. برای ۱۵ نفر دقیقاً همون چیزی که گفتید سفارش دادم و کافی بود.",
    pageType: "blog",
    pageSlug: "birthday-cake-guide",
    pageTitle: "راهنمای کامل انتخاب کیک تولد",
    createdAt: "2026-02-20T10:30:00.000Z",
    status: "approved",
    reply: {
      text: "خوشحالم مفید بوده سارا جان. اگر برای سفارش بعدی سوالی داشتید بفرستید.",
      createdAt: "2026-02-20T14:00:00.000Z",
    },
  },
  {
    id: "cmt-seed-2",
    name: "نیما ر.",
    text: "آیا کیک شکلاتی برای ارسال تا کرج هم دارید؟",
    pageType: "blog",
    pageSlug: "homemade-vs-industrial",
    pageTitle: "کیک خانگی یا صنعتی؟",
    createdAt: "2026-03-01T09:15:00.000Z",
    status: "pending",
    reply: null,
  },
];

function ensureCommentsFile() {
  const dir = path.dirname(commentsPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(commentsPath)) {
    fs.writeFileSync(
      commentsPath,
      JSON.stringify(seedComments, null, 2),
      "utf8"
    );
  }
}

export function readComments(): SiteComment[] {
  ensureCommentsFile();
  const raw = fs.readFileSync(commentsPath, "utf8");
  return JSON.parse(raw) as SiteComment[];
}

export function writeComments(comments: SiteComment[]) {
  ensureCommentsFile();
  fs.writeFileSync(commentsPath, JSON.stringify(comments, null, 2), "utf8");
}

export function getAllComments() {
  return readComments().sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}

export function getApprovedCommentsForPage(
  pageType: SiteComment["pageType"],
  pageSlug?: string
) {
  return getAllComments().filter((comment) => {
    if (comment.status !== "approved") return false;
    if (comment.pageType !== pageType) return false;
    if (pageType === "blog") return comment.pageSlug === pageSlug;
    return true;
  });
}

export function getCommentById(id: string) {
  return readComments().find((comment) => comment.id === id);
}

export function getPendingCommentsCount() {
  return readComments().filter((comment) => comment.status === "pending")
    .length;
}
