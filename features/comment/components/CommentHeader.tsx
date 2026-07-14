import { Comment } from "../types";
import { Star } from "lucide-react";

interface CommentHeaderProps {
  comment: Comment;
  isEditing: boolean;
}

export function CommentHeader({ comment, isEditing }: CommentHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-foreground">
          {comment.user?.firstName} {comment.user?.lastName}
        </span>
        <span className="text-[10px] text-muted-foreground">
          {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString("fa-IR") : ""}
        </span>
      </div>

      {!isEditing && comment.rating && (
        <div className="flex items-center gap-0.5 text-amber-500" dir="ltr">
          <span className="text-xs font-bold mr-1">{comment.rating}</span>
          <Star className="icon_size fill-current" />
        </div>
      )}
    </div>
  );
}
