import { InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import { createCommentApi } from "../api/api";
import { toast } from "sonner";
import { Comment } from "../types";
import { ApiResponse, User } from "@/shared/types";
import { Book } from "@/features/book";

type TreeComment = Comment & { replies?: Comment[] };

interface CreateCommentPayload {
  bookId: string;
  text?: string;
  rating?: number;
  parentId?: string | null;
}

export function useCreateCommentMutation(bookId: string, user?: User) {
  const queryClient = useQueryClient();
  const commentsQueryKey = ["comments", bookId];
  const bookQueryKey = ["book", bookId];

  return useMutation({
    mutationFn: createCommentApi,

    onMutate: async (variables: CreateCommentPayload) => {
      await queryClient.cancelQueries({ queryKey: commentsQueryKey });
      await queryClient.cancelQueries({ queryKey: bookQueryKey });

      const previousComments =
        queryClient.getQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(commentsQueryKey);
      const previousBookData = queryClient.getQueryData<ApiResponse<Book>>(bookQueryKey);

      const currentUserId = user?._id || `current-user-id-${Date.now()}`;

      queryClient.setQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(
        commentsQueryKey,
        (oldData) => {
          if (!oldData) return oldData;

          if (variables.parentId) {
            const optimisticReply: TreeComment = {
              _id: `mock-reply-id-${Date.now()}`,
              book: bookId,
              text: variables.text || "",
              parentId: variables.parentId,
              likes: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              user: {
                _id: currentUserId,
                firstName: user?.firstName || "شما",
                lastName: user?.lastName || "",
              },
            };

            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                data: (page.data || []).map((comment: TreeComment) => {
                  if (comment._id === variables.parentId) {
                    return {
                      ...comment,
                      replies: [optimisticReply, ...(comment.replies || [])],
                    };
                  }
                  return comment;
                }),
              })),
            };
          }

          let hasExistingRootFeedback = false;

          const updatedPages = oldData.pages.map((page) => ({
            ...page,
            data: (page.data || []).map((comment: TreeComment) => {
              if (comment.user?._id === currentUserId && !comment.parentId) {
                hasExistingRootFeedback = true;
                return {
                  ...comment,
                  ...(variables.text !== undefined && { text: variables.text }),
                  ...(variables.rating !== undefined && { rating: variables.rating }),
                  updatedAt: new Date().toISOString(),
                };
              }
              return comment;
            }),
          }));

          if (hasExistingRootFeedback) {
            return { ...oldData, pages: updatedPages };
          }

          const optimisticComment: TreeComment = {
            _id: `mock-root-id-${Date.now()}`,
            book: bookId,
            text: variables.text || "",
            parentId: null,
            rating: variables.rating,
            likes: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            replies: [],
            user: {
              _id: currentUserId,
              firstName: user?.firstName || "شما",
              lastName: user?.lastName || "",
            },
          };

          return {
            ...oldData,
            pages: oldData.pages.map((page, index) => {
              if (index === 0) {
                return { ...page, data: [optimisticComment, ...(page.data || [])] };
              }
              return page;
            }),
          };
        },
      );

      if (variables.rating && !variables.parentId) {
        queryClient.setQueryData<ApiResponse<Book>>(bookQueryKey, (oldBookData) => {
          if (!oldBookData || !oldBookData.data) return oldBookData;

          const currentBook = oldBookData.data;

          let userHadPriorRating = false;
          let oldUserRatingValue = 0;

          if (previousComments) {
            for (const page of previousComments.pages) {
              const found = (page.data || []).find(
                (c) => c.user?._id === currentUserId && !c.parentId && c.rating !== undefined,
              );
              if (found && found.rating) {
                userHadPriorRating = true;
                oldUserRatingValue = found.rating;
                break;
              }
            }
          }

          const oldQuantity = currentBook.ratingsQuantity || 0;
          const oldAverage = currentBook.ratingsAverage || 0;

          const rating = variables.rating || 0;

          let newQuantity = oldQuantity;
          let newAverage = oldAverage;

          if (userHadPriorRating) {
            const totalSumWithoutOld = oldAverage * oldQuantity - oldUserRatingValue;
            newAverage = Number(((totalSumWithoutOld + rating) / oldQuantity).toFixed(1));
          } else {
            newQuantity = oldQuantity + 1;
            newAverage = Number(((oldAverage * oldQuantity + rating) / newQuantity).toFixed(1));
          }

          return {
            ...oldBookData,
            data: {
              ...currentBook,
              ratingsQuantity: newQuantity,
              ratingsAverage: newAverage,
            },
          };
        });
      }

      return { previousComments, previousBookData };
    },

    onError: (error: any, variables, context) => {
      toast.error(error?.response?.data?.message || "خطایی در ثبت رخ داد.");
      if (context?.previousComments)
        queryClient.setQueryData(commentsQueryKey, context.previousComments);
      if (context?.previousBookData)
        queryClient.setQueryData(bookQueryKey, context.previousBookData);
    },

    onSuccess: (response) => {
      toast.success(response.message || "اطلاعات با موفقیت ثبت شد.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: commentsQueryKey });
      queryClient.invalidateQueries({ queryKey: bookQueryKey });
      queryClient.invalidateQueries({ queryKey: ["my-comments"] });
    },
  });
}
