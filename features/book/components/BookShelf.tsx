"use client";
import { BaseShelf } from "@/shared/components/common/BaseShelf";
import { Book } from "../types";
import { BookCard } from "./BookCard";
import { BookCardSkeleton } from "./BookCardSkeleton";

interface BookShelfProps {
  title: string;
  seeAllLink: string;
  books?: Book[];
  isDiscountShelf?: boolean;
  isLoading?: boolean;
}
export function BookShelf({ title, seeAllLink, books = [], isLoading }: BookShelfProps) {
  if (!isLoading && books.length === 0) return null;
  return (
    <BaseShelf title={title} seeAllLink={seeAllLink} seeAllText="مشاهده همه">
      <div className="flex gap-5 pt-1 px-1" dir="rtl">
        {isLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="w-44 sm:w-56 shrink-0">
                <BookCardSkeleton />
              </div>
            ))
          : books.map((book) => (
              <div key={book._id} className="w-44 sm:w-56 shrink-0">
                <BookCard book={book} />
              </div>
            ))}
      </div>
    </BaseShelf>
  );
}
