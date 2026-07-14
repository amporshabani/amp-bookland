import { buildTree } from "@/shared/lib/tree";
import { Comment } from "../types";

export interface TreeComment extends Comment {
  replies: TreeComment[];
}

export function buildCommentTree(comments: Comment[]): TreeComment[] {
  return buildTree(comments, "replies");
}
