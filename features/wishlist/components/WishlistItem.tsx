import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { Book } from "@/features/book";
import { WishlistButton } from "./WishlistButton";
import { Wishlist } from "../types";

interface WishlistItemProps {
  book: Wishlist | Book;
}

export function WishlistItem({ book }: WishlistItemProps) {
  return (
    <div className="border border-border/40 p-3 rounded-2xl flex gap-3.5 items-center bg-card shadow-xs group hover:border-border/80 transition-all relative">
      <div className="w-12 h-16 shrink-0 bg-background rounded-xl border border-border/20 overflow-hidden shadow-inner relative">
        {book.imageUrl ? (
          <Image
            src={book.imageUrl}
            alt={book.title}
            fill
            sizes="48px"
            className="object-cover group-hover:scale-105 transition-transform"
            priority={false}
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted-foreground/30">
            <BookOpen className="h-4 w-4" />
          </div>
        )}
      </div>

      <div className="space-y-1.5 min-w-0 flex-1">
        <Link
          href={`/books/${book.slug}`}
          className="font-bold text-xs sm:text-sm text-foreground block hover:text-primary transition-colors truncate pl-8"
        >
          {book.title}
        </Link>
        <p className="text-xs text-muted-foreground font-medium">
          <span className="font-mono text-foreground/80 font-bold">
            {book.price.toLocaleString()}
          </span>{" "}
          تومان
        </p>
      </div>

      <div className="absolute left-2 top-1/2 -translate-y-1/2">
        <WishlistButton book={book as Book} />
      </div>
    </div>
  );
}
