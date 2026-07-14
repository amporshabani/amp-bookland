import { useInfiniteQuery } from "@tanstack/react-query";
import { getBookCommentsApi } from "../api/api";

export function useBookCommentsInfinite(bookId: string) {
  return useInfiniteQuery({
    queryKey: ["comments", bookId],
    queryFn: ({ pageParam = 1 }) => getBookCommentsApi(bookId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  });
}
