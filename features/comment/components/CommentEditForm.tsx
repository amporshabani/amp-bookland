import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCommentSchema, CreateCommentInput } from "../schemas/comment.schema";
import { Comment } from "../types";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { CornerDownLeft } from "lucide-react";
import { RatingSelect } from "./RatingSelect";

interface CommentEditFormProps {
  comment: Comment;
  bookId: string;
  isUpdating: boolean;
  onUpdate: (
    payload: { commentId: string; text?: string; rating?: number },
    callbacks: { onSuccess: () => void },
  ) => void;
  onCancel: () => void;
}

export function CommentEditForm({
  comment,
  bookId,
  isUpdating,
  onUpdate,
  onCancel,
}: CommentEditFormProps) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateCommentInput>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: {
      bookId,
      text: comment.text || "",
      rating: comment.rating,
    },
  });

  const onSubmit = (data: CreateCommentInput) => {
    onUpdate(
      {
        commentId: comment._id,
        text: data.text,
        rating: !comment.parentId ? data.rating : undefined,
      },
      { onSuccess: onCancel },
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 mt-1 bg-muted/30 p-3 rounded-xl border border-border/40"
    >
      {!comment.parentId && (
        <Controller
          control={control}
          name="rating"
          render={({ field }) => <RatingSelect value={field.value} onChange={field.onChange} />}
        />
      )}

      <div className="space-y-1">
        <Controller
          control={control}
          name="text"
          render={({ field }) => (
            <Textarea
              value={field.value}
              onChange={field.onChange}
              className={`resize-none text-xs sm:text-sm p-3 rounded-xl bg-card border-border/60 ${
                errors.text ? "border-destructive/60 focus-visible:ring-destructive" : ""
              }`}
              rows={3}
            />
          )}
        />
        {errors.text?.message && (
          <p className="text-[11px] text-destructive font-medium mr-1">{errors.text.message}</p>
        )}
      </div>

      <div className="flex gap-2 justify-start pt-1">
        <Button size="xs" type="submit" className="rounded-lg px-3" disabled={isUpdating}>
          <CornerDownLeft className="h-3 w-3 ml-1" />
          {isUpdating ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </Button>
        <Button
          size="xs"
          type="button"
          variant="ghost"
          className="rounded-lg px-3 text-muted-foreground"
          onClick={onCancel}
        >
          انصراف
        </Button>
      </div>
    </form>
  );
}
