"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/components/ui/button";

interface RatingSelectProps {
  value?: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
}

export function RatingSelect({ value = 0, onChange, readOnly = false }: RatingSelectProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const currentValue = !readOnly && hoverValue !== null ? hoverValue : value;

  return (
    <div
      className={cn("flex items-center gap-1 w-fit", readOnly ? "cursor-default" : "cursor-pointer")}
      dir="ltr"
      onMouseLeave={() => !readOnly && setHoverValue(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFull = currentValue >= star;
        const isHalf = currentValue === star - 0.5;

        return (
          <div key={star} className="relative h-6 w-6 text-amber-400">
            <Star className="absolute inset-0 h-6 w-6 text-muted-foreground/25 stroke-[1.5]" />

            <div
              className={cn(
                "absolute inset-y-0 left-0 overflow-hidden transition-all duration-100 pointer-events-none",
                isFull ? "w-6" : isHalf ? "w-3" : "w-0"
              )}
            >
              <Star className="h-6 w-6 fill-current stroke-amber-500" />
            </div>

            {!readOnly && onChange && (
              <div className="absolute inset-0 flex">
                <Button
                  variant="link"
                  type="button"
                  className="w-1/2 h-full p-0 z-10 cursor-pointer"
                  onClick={() => onChange(star - 0.5)}
                  onMouseEnter={() => setHoverValue(star - 0.5)}
                />
                <Button
                  variant="link"
                  type="button"
                  className="w-1/2 h-full p-0 z-10 cursor-pointer"
                  onClick={() => onChange(star)}
                  onMouseEnter={() => setHoverValue(star)}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}