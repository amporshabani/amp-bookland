import { InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCommentApi } from "../api/api";
import { toast } from "sonner";
import { Comment } from "../types";
import { ApiResponse } from "@/shared/types";

type TreeComment = Comment & { replies?: Comment[] };

export function useDeleteCommentMutation(bookId: string) {
  const queryClient = useQueryClient();
  const commentsQueryKey = ["comments", bookId];
  const myCommentsQueryKey = ["my-comments"];

  return useMutation({
    mutationFn: deleteCommentApi,

    onMutate: async (commentId: string) => {
      await queryClient.cancelQueries({ queryKey: commentsQueryKey });
      await queryClient.cancelQueries({ queryKey: myCommentsQueryKey });

      const previousComments = queryClient.getQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(commentsQueryKey);
      const previousMyComments = queryClient.getQueryData<ApiResponse<Comment[]>>(myCommentsQueryKey);

      queryClient.setQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(commentsQueryKey, (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            data: (page.data || [])
              .filter((comment) => comment._id !== commentId)
              .map((comment) => ({
                ...comment,
                replies: comment.replies ? comment.replies.filter((reply) => reply._id !== commentId) : [],
              })),
          })),
        };
      });

      queryClient.setQueryData<ApiResponse<any[]>>(myCommentsQueryKey, (oldData) => {
        if (!oldData || !oldData.data) return oldData;
        return {
          ...oldData,
          data: oldData.data.filter((comment) => comment._id !== commentId),
        };
      });

      return { previousComments, previousMyComments };
    },

    onError: (error: any, commentId, context) => {
      toast.error(error?.response?.data?.message || "خطایی در حذف رخ داد.");

      if (context?.previousComments) {
        queryClient.setQueryData(commentsQueryKey, context.previousComments);
      }
      if (context?.previousMyComments) {
        queryClient.setQueryData(myCommentsQueryKey, context.previousMyComments);
      }
    },

    onSuccess: (response) => {
      toast.success(response.message || "با موفقیت حذف شد.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: commentsQueryKey });
      queryClient.invalidateQueries({ queryKey: myCommentsQueryKey });
      queryClient.invalidateQueries({ queryKey: ["book", bookId] });
    },
  });
}