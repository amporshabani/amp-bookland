"use client";

import { ListLoader } from "@/shared/components/common";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useAuth } from "@/shared/hooks/useAuth";
import { Loader2, MessageSquare } from "lucide-react";
import { UIEvent } from "react";
import { useBookCommentsInfinite } from "../hooks/useBookComments";
import { Comment } from "../types";
import { BookCommentItem } from "./BookCommentItem";
import { UserFeedbackZone } from "./UserFeedbackZone";

export function CommentContainer({ bookId }: { bookId: string }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useBookCommentsInfinite(bookId);
  const { user } = useAuth();

  const currentUserId = user?._id || "";

  const allComments = data?.pages.flatMap((page) => page.data) || [];

  const userExistingFeedback = allComments.find(
    (comment) => comment.user?._id === currentUserId && !comment.parentId,
  );

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!hasNextPage || isFetchingNextPage) return;
    const target = e.currentTarget;
    const { scrollTop, scrollHeight, clientHeight } = target;

    if (scrollHeight - scrollTop <= clientHeight + 20) {
      fetchNextPage();
    }
  };

  if (isLoading) {
    return <ListLoader text="...در حال بارگذاری نظرات کاربران" />;
  }

  return (
    <section className="space-y-6 mt-8 text-right" dir="rtl">
      <div className="flex items-center gap-2 border-r-4 border-secondary pr-2">
        <MessageSquare className="h-5 w-5 text-secondary" />
        <h2 className="text-lg font-bold text-foreground">نظرات و امتیازهای کاربران</h2>
      </div>

      <UserFeedbackZone bookId={bookId} userExistingFeedback={userExistingFeedback} />

      <ScrollArea
        className="max-h-125 w-full rounded-2xl border border-border/40 bg-card/30 p-4 flex flex-col"
        dir="rtl"
        onScroll={handleScroll}
      >
        <div className="space-y-2 pl-2 w-full">
          {allComments.length === 0 ? (
            <div className="text-center py-12 text-xs text-muted-foreground/80 border border-dashed border-border/50 rounded-xl bg-muted/20">
              هنوز نظری برای این کتاب ثبت نشده است. اولین نظر را شما بنویسید!
            </div>
          ) : (
            allComments.map((comment: Comment) => (
              <BookCommentItem
                key={comment._id}
                comment={comment}
                bookId={bookId}
                currentUserId={currentUserId}
              />
            ))
          )}

          {isFetchingNextPage && (
            <div className="flex items-center justify-center gap-1.5 py-4 text-xs text-muted-foreground/80">
              <Loader2 className="icon_size animate-spin text-primary" />
              <span>در حال بارگذاری نظرات بیشتر...</span>
            </div>
          )}
        </div>
      </ScrollArea>
    </section>
  );
}
