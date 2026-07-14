"use client";

import { useEffect } from "react";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { CornerDownLeft, X, Star } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useCreateCommentMutation } from "../hooks";
import { CreateCommentInput, createCommentSchema } from "../schemas/comment.schema";
import { useAuth } from "@/shared/hooks";
import { RatingSelect } from "./RatingSelect"; 
import { Comment } from "../types";

interface CommentFormProps {
  bookId: string;
  parentId?: string | null;
  setShowReplyForm?: (value: boolean) => void;
  userExistingFeedback?: Comment;
  onCloseForm?: () => void; 
}

export function CommentForm({
  bookId,
  parentId = null,
  setShowReplyForm,
  userExistingFeedback,
  onCloseForm,
}: CommentFormProps) {
  const { user } = useAuth();
  const { mutate: createComment, isPending } = useCreateCommentMutation(bookId, user);

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<CreateCommentInput>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: {
      text: "",
      bookId,
      rating: undefined,
    },
  });

  useEffect(() => {
    if (userExistingFeedback && !parentId) {
      reset({
        text: userExistingFeedback.text || "",
        bookId,
        rating: userExistingFeedback.rating,
      });
    }
  }, [userExistingFeedback, parentId, bookId, reset]);

  const onSubmit = (data: CreateCommentInput) => {
    const payload = parentId 
      ? { ...data, parentId, rating: undefined } 
      : { ...data, parentId };

    createComment(payload, {
      onSuccess: () => {
        if (parentId) {
          setShowReplyForm?.(false);
          reset();
        } else {
          onCloseForm?.();
        }
      },
    });
  };

  const isEditingMode = !!userExistingFeedback && !parentId;

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-4 my-4 text-right bg-card/20 border border-border/50 rounded-2xl p-4 shadow-sm animate-in fade-in-50 slide-in-from-top-1 duration-200" 
      dir="rtl"
    >
      {!parentId && (
        <div className="flex items-center gap-3 border-b border-border/40 pb-3 mb-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
            <Star className="h-4 w-4 text-amber-500 fill-amber-500/20" />
            <span>امتیاز شما به این کتاب:</span>
          </div>
          <Controller
            control={control}
            name="rating"
            render={({ field }) => (
              <RatingSelect value={field.value || 0} onChange={field.onChange} />
            )}
          />
        </div>
      )}

      <div className="space-y-1.5">
        <Controller
          control={control}
          name="text"
          render={({ field }) => (
            <Textarea
              value={field.value}
              onChange={field.onChange}
              placeholder={
                parentId ? "پاسخ خود را بنویسید..." : "نظر یا نقد خود را درباره این کتاب بنویسید (اختیاری)..."
              }
              rows={3}
              className={`resize-none rounded-xl bg-card border border-border/60 focus-visible:ring-1 focus-visible:ring-primary shadow-sm text-xs sm:text-sm p-3 transition-all duration-200 ${
                errors.text ? "border-destructive/60 focus-visible:ring-destructive" : ""
              }`}
            />
          )}
        />

        {errors.text?.message && (
          <p className="text-[11px] text-destructive font-medium mr-1 animate-in fade-in-50 duration-200">
            {errors.text.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 justify-start pt-1">
        <Button
          type="submit"
          disabled={isPending}
          size="sm"
          className="flex items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold h-9 shadow-sm"
        >
          <CornerDownLeft className="icon_size opacity-80" />
          {parentId ? "ثبت پاسخ" : isEditingMode ? "ویرایش نظر و امتیاز" : "ثبت نظر و امتیاز"}
        </Button>

        {parentId && setShowReplyForm && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowReplyForm(false)}
            className="flex items-center justify-center gap-1 h-9 rounded-xl text-xs px-3 hover:bg-muted text-muted-foreground"
          >
            <X className="icon_size" />
            انصراف
          </Button>
        )}

        {!parentId && onCloseForm && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCloseForm}
            className="flex items-center justify-center gap-1 h-9 rounded-xl text-xs px-3 hover:bg-muted text-muted-foreground"
          >
            <X className="icon_size" />
            انصراف
          </Button>
        )}
      </div>
    </form>
  );
}