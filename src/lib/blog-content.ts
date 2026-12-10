import { marked } from "marked";
import { looksLikeHtml } from "@/lib/html";

export function toEditorHtml(content: string) {
  const trimmed = content.trim();
  if (!trimmed) return "";
  if (looksLikeHtml(trimmed)) return trimmed;
  return marked.parse(trimmed, { async: false }) as string;
}

export function toDisplayHtml(content: string) {
  return toEditorHtml(content);
}
