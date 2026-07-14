"use client";

import { Button } from "@/shared/components/ui/button";
import { Heart } from "lucide-react";
import { useToggleWishlistMutation } from "../hooks/useToggleWishlistMutation";
import { useWishlist } from "../hooks/useWishlist";
import { Book } from "@/features/book";

interface WishlistButtonProps {
  book: Book;
}

export function WishlistButton({ book }: WishlistButtonProps) {
  const { data: wishlist = [] } = useWishlist();
  const { mutate: toggleWishlist } = useToggleWishlistMutation();

  const isFavorite = wishlist.some((item: any) => item._id === book._id);

  return (
    <Button
      onClick={() => toggleWishlist(book)}
      type="button"
      variant="ghost"
      size="icon"
      className="rounded-full h-8 w-8 bg-background/80 hover:bg-background backdrop-blur-xs shadow-xs transition-all active:scale-90 group"
    >
      <Heart
        className={`h-4 w-4 transition-all duration-200 ${
          isFavorite
            ? "fill-red-500 text-red-500 scale-105"
            : "text-muted-foreground group-hover:text-foreground"
        }`}
      />
    </Button>
  );
}
