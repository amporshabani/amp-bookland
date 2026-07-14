"use client";

import { ArchiveSearch, EmptyState, Pagination } from "@/shared/components/common";

import { BookFilters } from "@/features/book/components/archive/BookFilters";
import { BookCard } from "@/features/book/components/BookCard";
import { BookCardSkeleton } from "@/features/book/components/BookCardSkeleton";
import { useBooks } from "@/features/book/hooks/useBooks";
import { Book, BookQueryParams } from "@/features/book/types";
import { NotFoundLogo } from "@/shared/components/common/NotFoundLogo";

interface BookArchiveProps {
  queryParams: BookQueryParams;
}

export function BookArchive({ queryParams }: BookArchiveProps) {
  const { data, isLoading } = useBooks(queryParams);

  const books: Book[] = data?.data || [];
  const totalPages = data?.totalPages || 1;
  const currentPage = data?.currentPage || 1;
  const currentSearch = queryParams?.q || "";

  const skeletonArray = Array.from({ length: 6 });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 text-right my-6" dir="rtl">
      <div className="w-full lg:col-span-4 xl:col-span-3 space-y-4">
        <ArchiveSearch placeholder="جستجوی نام کتاب، نویسنده..." currentValue={currentSearch} />

        <div className="bg-card/30 border border-border/40 p-4 rounded-2xl backdrop-blur-sm shadow-sm">
          <BookFilters queryParams={queryParams} />
        </div>
      </div>
      
      <div className="lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col justify-between min-h-[500px]">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 w-full">
            {skeletonArray.map((_, index) => (
              <BookCardSkeleton key={index} />
            ))}
          </div>
        ) : books.length === 0 ? (
          <EmptyState
            icon={NotFoundLogo}
            title="کتابی یافت نشد!"
            description="هیچ کتابی با فیلترهای انتخاب‌شده در سیستم پیدا نشد. می‌توانید فیلترها را ریست کرده یا عبارت جستجو را تغییر دهید."
          />
        ) : (
          <div className="space-y-8 animate-in fade-in duration-300 w-full flex flex-col justify-between h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
              {books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>

            <div className="pt-6 border-t border-border/40 mt-auto">
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
