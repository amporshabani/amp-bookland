"use client";

import { BaseShelf } from "@/shared/components/common";
import { CreatorCard } from "./CreatorCard";
import { CreatorCardSkeleton } from "./CreatorCardSkeleton";

interface PublisherShelfProps {
  title: string;
  seeAllLink: string;
  publishers?: any[];
  isLoading?: boolean;
}

export function PublisherShelf({
  title,
  seeAllLink,
  publishers = [],
  isLoading,
}: PublisherShelfProps) {
  if (!isLoading && publishers.length === 0) return null;

  console.log(publishers);

  return (
    <BaseShelf title={title} seeAllLink={seeAllLink} seeAllText="مشاهده همه">
      <div className="flex gap-5 pt-1 px-1" dir="rtl">
        {isLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="w-40 sm:w-48 shrink-0">
                <CreatorCardSkeleton role="publisher" />
              </div>
            ))
          : publishers.map((pub) => (
              <div key={pub._id} className="w-40 sm:w-48 shrink-0">
                <CreatorCard
                  slug={pub.slug}
                  fullName={pub.fullName}
                  booksCount={pub.booksCount}
                  imageUrl={pub.imageUrl}
                  role="publisher"
                />
              </div>
            ))}
      </div>
    </BaseShelf>
  );
}
