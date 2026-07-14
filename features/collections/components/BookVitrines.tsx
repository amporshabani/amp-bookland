"use client";

import { BookShelf } from "@/features/book";

interface BookVitrinesProps {
  collection?: any;
}

export function BookVitrines({ collection }: BookVitrinesProps) {
  return (
    <div className="space-y-12" dir="rtl">
      {collection?.books && collection.books.length > 0 && (
        <BookShelf
          title={collection.title}
          seeAllLink={`/collections/${collection.slug}`}
          books={collection.books}
        />
      )}
    </div>
  );
}
