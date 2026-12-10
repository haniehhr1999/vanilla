export type CommentStatus = "pending" | "approved" | "hidden";

export type CommentReply = {
  text: string;
  createdAt: string;
};

export type SiteComment = {
  id: string;
  name: string;
  text: string;
  pageType: "blog" | "general";
  pageSlug?: string;
  pageTitle?: string;
  createdAt: string;
  status: CommentStatus;
  reply?: CommentReply | null;
};
