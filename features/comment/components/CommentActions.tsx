"use client";

import { Heart, MessageSquare, Edit2, Trash2 } from "lucide-react";
import { Comment } from "../types";
import { Button } from "@/shared/components/ui/button";
import { ConfirmDeleteDialog } from "@/shared/components/common";

interface CommentActionsProps {
  comment: Comment;
  isLiked?: boolean;
  showReplyForm?: boolean;
  isOwner?: boolean;
  isDeleting?: boolean;
  allowReply?: boolean;
  onToggleLike?: () => void;
  onToggleReplyForm?: () => void;
  onStartEdit: () => void;
  onDelete: () => void;
}

export function CommentActions({
  comment,
  isLiked,
  showReplyForm,
  isOwner = true,
  isDeleting = false,
  allowReply = true,
  onToggleLike,
  onToggleReplyForm,
  onStartEdit,
  onDelete,
}: CommentActionsProps) {
  return (
    <div className="flex items-center justify-between border-t border-border/30 pt-2 text-muted-foreground w-full mt-3">
      <div className="flex items-center gap-3">
        <Button
          onClick={onToggleLike}
          className={`flex items-center gap-1 text-xs transition-colors hover:text-destructive ${
            isLiked ? "text-destructive font-semibold" : ""
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-all ${isLiked ? "fill-current scale-110 text-destructive" : ""}`}
          />
          <span>{comment.likes?.length || 0}</span>
        </Button>

        {allowReply && !comment.parentId && onToggleReplyForm && (
          <Button
            onClick={onToggleReplyForm}
            className={`flex items-center gap-1 text-xs transition-colors ${
              showReplyForm ? "text-primary font-medium" : ""
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>پاسخ</span>
          </Button>
        )}
      </div>

      {isOwner && (
        <div className="flex items-center gap-2">
          <Button
            onClick={onStartEdit}
            className="p-1 hover:text-primary transition-colors rounded-md hover:bg-muted"
            title="ویرایش"
          >
            <Edit2 className="icon_size" />
          </Button>
          <ConfirmDeleteDialog onConfirm={onDelete} isDeleting={isDeleting}>
            <Button variant="destructive">حذف</Button>
          </ConfirmDeleteDialog>
        </div>
      )}
    </div>
  );
}
