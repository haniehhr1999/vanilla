import { CommentsManager } from "@/components/admin/comments-manager";
import { getAllComments } from "@/lib/comments";

export default function AdminCommentsPage() {
  const comments = getAllComments();
  return <CommentsManager comments={comments} />;
}
