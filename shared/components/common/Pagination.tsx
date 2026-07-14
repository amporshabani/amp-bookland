"use client";

import { Button } from "@/shared/components/ui/button";
import { useFilterParams } from "@/shared/hooks/useFilterParams";
import { useMemo } from "react";

interface AppPaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: AppPaginationProps) {
  const { updateFilters } = useFilterParams();

  const pageNumbers = useMemo(() => {
    const pages: (number | string)[] = [];

    pages.push(1);

    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);

    if (startPage > 2) {
      pages.push("ellipsis-start");
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (endPage < totalPages - 1) {
      pages.push("ellipsis-end");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  }, [currentPage, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 pt-6" dir="rtl">
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => updateFilters({ page: currentPage - 1 })}
      >
        قبلی
      </Button>

      <div className="flex gap-1 items-center">
        {pageNumbers.map((page, index) => {
          if (typeof page === "string") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="w-8 h-8 flex items-center justify-center text-sm text-muted-foreground select-none"
              >
                ...
              </span>
            );
          }

          return (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              className="w-8 h-8"
              onClick={() => updateFilters({ page: page })}
            >
              {page}
            </Button>
          );
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => updateFilters({ page: currentPage + 1 })}
      >
        بعدی
      </Button>
    </div>
  );
}
