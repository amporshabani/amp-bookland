"use client";

import { CategoryShelf } from "@/features/category";

interface CategoryVitrinesProps {
  categories: any[];
}

export  function CategoryVitrines({ categories }: CategoryVitrinesProps) {
  if (!categories || categories.length === 0) return null;

  return (
    <CategoryShelf title="دسته‌بندی‌های داغ" seeAllLink="/categories" categories={categories} />
  );
}
