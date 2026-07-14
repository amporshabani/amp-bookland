"use client";

import { useState } from "react";
import { Star, Edit3, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { CommentForm } from "./CommentForm";
import { Comment } from "../types";
import { RatingSelect } from "./RatingSelect";
import { useAuth } from "@/shared/hooks";
import { toast } from "sonner";

interface UserFeedbackZoneProps {
  bookId: string;
  userExistingFeedback?: Comment;
}

export function UserFeedbackZone({ bookId, userExistingFeedback }: UserFeedbackZoneProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { isAuthenticated } = useAuth();

  const handleOpenForm = () => {
    if (!isAuthenticated) {
      toast.error("برای ثبت نظر ابتدا وارد شوید");
      return
    }
    setIsFormOpen(true)
  };

  if (isFormOpen) {
    return (
      <div className="animate-in fade-in-50 slide-in-from-top-2 duration-300">
        <CommentForm
          bookId={bookId}
          userExistingFeedback={userExistingFeedback}
          onCloseForm={() => setIsFormOpen(false)}
        />
      </div>
    );
  }

  if (userExistingFeedback) {
    const { rating, text } = userExistingFeedback;
    return (
      <div
        className="bg-muted/30 border border-border/50 rounded-2xl p-5 text-right space-y-3"
        dir="rtl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-secondary/10 text-secondary px-2.5 py-1 rounded-lg">
              فیدبک شما
            </span>
            {rating && <RatingSelect readOnly value={rating} />}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFormOpen(true)}
            className="h-8 rounded-xl text-xs gap-1.5 border-border/60 text-muted-foreground hover:text-foreground"
          >
            <Edit3 className="icon_size" />
            ویرایش فیدبک
          </Button>
        </div>

        {text ? (
          <p className="text-sm text-foreground/90 leading-relaxed pr-1">{text}</p>
        ) : (
          <p className="text-xs text-muted-foreground italic pr-1">
            شما فقط امتیاز ثبت کرده‌اید و متنی ننوشته‌اید.
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className="bg-card border border-dashed border-border/80 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:border-primary/40 group"
      dir="rtl"
    >
      <div className="flex items-center gap-0.5 opacity-40 group-hover:opacity-70 transition-opacity">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="h-5 w-5 text-muted-foreground" />
        ))}
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-bold text-foreground">هنوز به این کتاب امتیاز نداده‌اید</h4>
        <p className="text-xs text-muted-foreground">
          تجربه خود از خواندن این کتاب را با دیگران به اشتراک بگذارید.
        </p>
      </div>

      <Button
        onClick={handleOpenForm}
        size="sm"
        className="rounded-xl text-xs font-semibold px-4 h-9 mt-1 gap-1.5 shadow-sm"
      >
        <Plus className="h-4 w-4" />
        ثبت نظر و امتیاز
      </Button>
    </div>
  );
}
