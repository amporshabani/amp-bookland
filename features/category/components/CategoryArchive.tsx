"use client";

import { Folder } from "lucide-react";
import { useCategories } from "../hooks/useCategories";

import { ArchiveSearch, EmptyState, ListLoader, Pagination } from "@/shared/components/common";
import { CategoryCard } from "./CategoryCard";

interface CategoryArchiveProps {
  queryParams: {
    page: number;
    q?: string;
    limit: number;
    parentId: "null";
  };
}

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
}

export function CategoryArchive({ queryParams }: CategoryArchiveProps) {
  const { isLoading, data } = useCategories(queryParams);

  const categories: CategoryItem[] = data?.data || [];
  const totalPages = data?.totalPages || 1;
  const currentPage = data?.currentPage || 1;
  const currentValue = queryParams.q || "";

  if (isLoading) return <ListLoader text="در حال به‌روزرسانی لیست دسته‌بندی‌ها..." />;

  if (categories.length === 0) {
    return (
      <EmptyState
        icon={Folder}
        title="هیچ دسته‌بندی موضوعی یافت نشد!"
        description="لطفاً فیلترهای خود را تغییر دهید."
      />
    );
  }

  return (
    <div className="space-y-8 text-right" dir="rtl">
      <ArchiveSearch currentValue={currentValue} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <CategoryCard
            key={category._id}
            href={`/categories/${category.slug}`}
            title={category.name}
            subtitle={category.description}
            imageUrl={category.imageUrl}
            fallbackIcon={Folder}
          />
        ))}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
