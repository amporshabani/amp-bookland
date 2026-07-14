import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";
import { Book } from "../../types";

interface SearchResultItemProps {
  book: Book;
  onClick: () => void;
}

export function SearchResultItem({ book, onClick }: SearchResultItemProps) {
  return (
    <Link
      href={`/books/${book.slug}`}
      onClick={onClick}
      className="flex items-center gap-3 p-2.5 hover:bg-primary/10 rounded-xl transition-colors group text-right border border-transparent hover:border-primary/5"
    >
      <div className="relative w-10 h-14 shrink-0 bg-muted rounded-lg border border-border/30 overflow-hidden flex items-center justify-center shadow-sm">
        {book.imageUrl ? (
          <Image
            src={book.imageUrl}
            alt={book.title}
            fill
            sizes="40px"
            className="object-cover group-hover:scale-105 transition-transform"
          />
        ) : (
          <BookOpen className="h-4 w-4 text-muted-foreground/40" />
        )}
      </div>

      <div className="flex flex-col grow min-w-0 gap-0.5">
        <span className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
          {book.title}
        </span>
        <span className="text-[10px] sm:text-xs text-muted-foreground group-hover:text-foreground/70 transition-colors truncate">
          {book.author?.fullName || "نویسنده ناشناس"}
        </span>
      </div>

      {book.publisher?.fullName && <Badge>{book.publisher.fullName}</Badge>}
    </Link>
  );
}
