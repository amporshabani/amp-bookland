"use client";
import { useState, memo } from "react";
import Link from "next/link";
import { BookOpen, Star } from "lucide-react";
import {
  useDeleteCommentMutation,
  useUpdateCommentMutation,
  useToggleCommentLikeMutation,
} from "../hooks";
import { CommentEditForm } from "./CommentEditForm";
import { CommentActions } from "./CommentActions";
import { Comment } from "../types";
import Image from "next/image";
interface UserCommentItemProps {
  comment: Comment & { book?: { _id: string; title: string; slug: string; imageUrl?: string } };
  currentUserId?: string;
}

export const UserCommentItem = memo(function UserCommentItem({
  comment,
  currentUserId,
}: UserCommentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const bookId = comment.book?._id || "";

  const { mutate: deleteComment, isPending: isDeleting } = useDeleteCommentMutation(bookId);
  const { mutate: updateComment, isPending: isUpdatingComment } = useUpdateCommentMutation(bookId);
  const { mutate: toggleLike } = useToggleCommentLikeMutation({
    bookId,
    currentUserId: currentUserId || "",
  });

  const isLiked = comment.likes?.includes(currentUserId || "");

  const handleDelete = () => {
    deleteComment(comment._id);
  };
  
  const handleUpdate = (
    payload: { commentId: string; text?: string; rating?: number },
    callbacks: { onSuccess: () => void },
  ) => {
    updateComment(payload, { onSuccess: callbacks.onSuccess });
  };
  return (
    <div
      className="p-4 border border-border/40 rounded-2xl bg-card flex flex-col shadow-xs hover:border-border/80 transition-all text-right"
      dir="rtl"
    >
      <div className="flex gap-4 items-start w-full">
        <div className="w-16 h-20 shrink-0 bg-background rounded-lg border border-border/20 overflow-hidden shadow-inner">
          {comment.book?.imageUrl ? (
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={comment.book.imageUrl}
                alt={comment.book.title || "کتاب"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground/30 bg-muted/20">
              <BookOpen className="h-6 w-6" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <Link
              href={`/books/${comment.book?.slug || ""}`}
              className="text-xs font-bold text-primary hover:underline block"
            >
              در مورد کتاب: {comment.book?.title || "کتاب حذف شده"}
            </Link>
            {!isEditing && comment.rating && (
              <div className="flex items-center gap-0.5 text-amber-500" dir="ltr">
                <span className="text-xs font-bold mr-1">{comment.rating}</span>
                <Star className="icon_size fill-current" />
              </div>
            )}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isEditing ? (
              <CommentEditForm
                comment={comment}
                bookId={bookId}
                isUpdating={isUpdatingComment}
                onUpdate={handleUpdate}
                onCancel={() => setIsEditing(false)}
              />
            ) : (
              comment.text && (
                <p className="text-foreground/90 whitespace-pre-line bg-muted/40 p-3 rounded-xl">
                  {comment.text}
                </p>
              )
            )}
          </div>
        </div>
      </div>
      <CommentActions
        comment={comment}
        isLiked={isLiked}
        isOwner={true}
        isDeleting={isDeleting}
        allowReply={false}
        onToggleLike={() => toggleLike(comment._id)}
        onStartEdit={() => setIsEditing(true)}
        onDelete={handleDelete}
      />
    </div>
  );
});
