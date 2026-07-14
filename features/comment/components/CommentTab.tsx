"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { UserCommentItem } from "@/features/comment/components/UserCommentItem";
import { useMyComments } from "@/features/comment/hooks/useMyComments";
import { Pagination } from "@/shared/components/common/Pagination";
import { useFilterParams } from "@/shared/hooks/useFilterParams";
import { Loader2, MessageSquareText } from "lucide-react";

export function CommentTab() {
  const router = useRouter();
  const pathname = usePathname();
  const { searchParams } = useFilterParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const { data, isLoading } = useMyComments({ page: currentPage, limit: 5 });

  const comments = data?.comments || [];

  const totalPages = data?.totalPages || 1;

  useEffect(() => {
    if (!isLoading && currentPage > 1 && comments.length === 0) {
      const params = new URLSearchParams(window.location.search);

      if (currentPage - 1 === 1) {
        params.delete("page");
      } else {
        params.set("page", String(currentPage - 1));
      }

      router.push(`${pathname}?${params.toString()}`);
    }
  }, [comments, currentPage, isLoading, router, pathname]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20 gap-2 text-xs text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>در حال بارگذاری نظرات شما...</span>
      </div>
    );
  }

  if (comments.length === 0 && currentPage === 1) {
    return (
      <div className="text-center py-16 border border-dashed border-border/60 rounded-2xl bg-card/30 text-xs text-muted-foreground">
        هنوز هیچ نظری ثبت نکرده‌اید.
      </div>
    );
  }

  return (
    <div className="space-y-4 text-right" dir="rtl">
      <div className="flex items-center gap-1.5 border-r-4 border-secondary pr-2 mb-6">
        <MessageSquareText className="h-5 w-5 text-secondary" />
        <h2 className="text-base sm:text-lg font-black text-foreground">نظرات من</h2>
      </div>

      <div className="space-y-3">
        {comments?.map((comment: any) => (
          <UserCommentItem key={comment._id} comment={comment} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pt-4">
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}
