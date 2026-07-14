"use client";

import { Folder } from "lucide-react";

import { BaseShelf } from "@/shared/components/common";
import { CategoryCard } from "./CategoryCard";
import { CategoryCardSkeleton } from "./CategoryCardSkeleton";

interface CategoryData {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
}

interface CategoryShelfProps {
  title: string;
  seeAllLink: string;
  categories?: CategoryData[];
  isLoading?: boolean;
}

export function CategoryShelf({
  title,
  seeAllLink,
  categories = [],
  isLoading,
}: CategoryShelfProps) {
  if (!isLoading && categories.length === 0) return null;

  return (
    <BaseShelf title={title} seeAllLink={seeAllLink} seeAllText="مشاهده همه">
      {isLoading
        ? Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="w-36 sm:w-44 md:w-52 shrink-0 inline-block vertical-top whitespace-normal"
            >
              <CategoryCardSkeleton />
            </div>
          ))
        : categories.map((category) => (
            <div
              key={category._id}
              className="w-36 sm:w-44 md:w-52 shrink-0 inline-block vertical-top whitespace-normal"
            >
              <CategoryCard
                title={category.name}
                subtitle={category.description}
                imageUrl={category.imageUrl}
                href={`/categories/${category.slug}`}
                fallbackIcon={Folder}
              />
            </div>
          ))}
    </BaseShelf>
  );
}
