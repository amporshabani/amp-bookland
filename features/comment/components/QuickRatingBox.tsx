"use client";

import { useState, useEffect } from "react";
import { useCreateCommentMutation } from "../hooks";
import { RatingSelect } from "./RatingSelect";
import { Button } from "@/shared/components/ui/button";
import { Star } from "lucide-react";
import { useAuth } from "@/shared/hooks";

interface QuickRatingBoxProps {
  bookId: string;
  initialRating?: number;
}

export function QuickRatingBox({ bookId, initialRating = 0 }: QuickRatingBoxProps) {
  const { user } = useAuth();
  const [rating, setRating] = useState<number>(initialRating);

  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const { mutate: submitRating, isPending } = useCreateCommentMutation(bookId, user);
  const hasChanged = rating !== initialRating;

  const handleSubmit = () => {
    if (rating === 0 || isPending) return;

    submitRating({
      bookId,
      rating,
    });
  };

  return (
    <div className="flex-col flex justify-center items-center gap-3" dir="rtl">
      <div className="flex items-center gap-2 text-foreground">
        <Star className="h-5 w-5 text-amber-500 fill-amber-500/20" />
        <h3 className="text-lg font-bold">امتیاز شما به این کتاب</h3>
      </div>

      <RatingSelect value={rating} onChange={setRating} />

      <Button
        onClick={handleSubmit}
        disabled={!hasChanged || rating === 0 || isPending}
        size="lg"
        className="rounded-xl text-xs font-semibold px-5 h-9"
      >
        {isPending ? "در حال ثبت..." : initialRating > 0 ? "ویرایش امتیاز" : "ثبت امتیاز"}
      </Button>
    </div>
  );
}
