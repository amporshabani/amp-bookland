"use client";

import { useState, memo } from "react";
import { Comment } from "../types";
import { Star } from "lucide-react";
import {
  useDeleteCommentMutation,
  useToggleCommentLikeMutation,
  useUpdateCommentMutation,
} from "../hooks";
import { CommentForm } from "./CommentForm";
import { CommentHeader } from "./CommentHeader";
import { CommentEditForm } from "./CommentEditForm";
import { CommentActions } from "./CommentActions";

interface BookCommentItemProps {
  comment: Comment & { replies?: Comment[] };
  bookId: string;
  currentUserId?: string;
}

export const BookCommentItem = memo(function BookCommentItem({
  comment,
  bookId,
  currentUserId,
}: BookCommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { mutate: toggleLike } = useToggleCommentLikeMutation({
    bookId,
    currentUserId: currentUserId || "",
  });
  const { mutate: deleteComment, isPending: isDeleting } = useDeleteCommentMutation(bookId);
  const { mutate: updateComment, isPending: isUpdating } = useUpdateCommentMutation(bookId);

  const isOwner = currentUserId === comment.user?._id;
  const isLiked = comment.likes?.includes(currentUserId || "");

  const handleDelete = () => {
    if (window.confirm("آیا از حذف این نظر و پاسخ‌های مربوط به آن مطمئن هستید؟")) {
      deleteComment(comment._id);
    }
  };

  return (
    <div className="border border-border/40 bg-card/40 rounded-xl p-4 space-y-3 text-right" dir="rtl">
      <div className="flex items-center justify-between w-full">
        <CommentHeader comment={comment} isEditing={isEditing} />

        {!isEditing && comment.rating && (
          <div className="flex items-center gap-1 text-amber-500 bg-amber-500/5 px-2 py-1 rounded-lg border border-amber-500/10" dir="ltr">
            <span className="text-xs font-bold">{comment.rating}</span>
            <Star className="icon_size fill-current" />
          </div>
        )}
      </div>

      <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        {isEditing ? (
          <CommentEditForm
            comment={comment}
            bookId={bookId}
            isUpdating={isUpdating}
            onUpdate={updateComment}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          comment.text && <p className="text-foreground/90 whitespace-pre-line">{comment.text}</p>
        )}
      </div>

      <CommentActions
        comment={comment}
        isLiked={isLiked}
        showReplyForm={showReplyForm}
        isOwner={isOwner}
        isDeleting={isDeleting}
        onToggleLike={() => toggleLike(comment._id || "")}
        onToggleReplyForm={() => setShowReplyForm(!showReplyForm)}
        onStartEdit={() => setIsEditing(true)}
        onDelete={handleDelete}
      />

      {showReplyForm && (
        <div className="mt-2 pr-4 border-r-2 border-primary/40 animate-in fade-in-40 duration-200">
          <CommentForm bookId={bookId} parentId={comment._id} setShowReplyForm={setShowReplyForm} />
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-3 pr-4 border-r border-border/60 bg-muted/5 rounded-l-lg py-1">
          {comment.replies.map((reply) => (
            <BookCommentItem
              key={reply._id}
              comment={reply}
              bookId={bookId}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      )}
    </div>
  );
});