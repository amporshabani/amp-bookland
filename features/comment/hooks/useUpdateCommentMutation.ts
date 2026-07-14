import { InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCommentApi } from "../api/api";
import { toast } from "sonner";
import { Comment } from "../types";
import { ApiResponse } from "@/shared/types";

type TreeComment = Comment & { replies?: Comment[] };

interface UpdateCommentPayload {
  commentId: string;
  text?: string;
  rating?: number;
}

export function useUpdateCommentMutation(bookId: string) {
  const queryClient = useQueryClient();
  const commentsQueryKey = ["comments", bookId];
  const myCommentsQueryKey = ["my-comments"];

  return useMutation({
    mutationFn: updateCommentApi,

    onMutate: async (variables: UpdateCommentPayload) => {
      await queryClient.cancelQueries({ queryKey: commentsQueryKey });
      await queryClient.cancelQueries({ queryKey: myCommentsQueryKey });

      const previousComments =
        queryClient.getQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(commentsQueryKey);
      const previousMyComments = queryClient.getQueryData(myCommentsQueryKey);

      const updateCommentFields = (comment: any) => ({
        ...comment,
        ...(variables.text !== undefined && { text: variables.text }),
        ...(variables.rating !== undefined && { rating: variables.rating }),
        updatedAt: new Date().toISOString(),
      });

      if (previousComments) {
        queryClient.setQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(
          commentsQueryKey,
          (oldData) => {
            if (!oldData) return oldData;

            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                data: (page.data || []).map((comment: TreeComment): TreeComment => {
                  if (comment._id === variables.commentId) {
                    return updateCommentFields(comment);
                  }

                  if (comment.replies && comment.replies.length > 0) {
                    return {
                      ...comment,
                      replies: comment.replies.map((reply) =>
                        reply._id === variables.commentId ? updateCommentFields(reply) : reply,
                      ),
                    };
                  }

                  return comment;
                }),
              })),
            };
          },
        );
      }

      queryClient.setQueriesData({ queryKey: myCommentsQueryKey }, (oldData: any) => {
        if (!oldData || !oldData.data) return oldData;

        const updateList = (list: any[]) =>
          list.map((c) => (c._id === variables.commentId ? updateCommentFields(c) : c));

        return {
          ...oldData,
          data: Array.isArray(oldData.data)
            ? updateList(oldData.data)
            : oldData.data.comments
              ? { ...oldData.data, comments: updateList(oldData.data.comments) }
              : oldData.data,
        };
      });

      return { previousComments, previousMyComments };
    },

    onError: (error: any, variables, context) => {
      toast.error(error?.response?.data?.message || "خطایی در ویرایش نظر رخ داد.");

      if (context?.previousComments) {
        queryClient.setQueryData(commentsQueryKey, context.previousComments);
      }
      if (context?.previousMyComments) {
        queryClient.setQueryData(myCommentsQueryKey, context.previousMyComments);
      }
    },

    onSuccess: (response) => {
      toast.success(response.message || "نظر شما با موفقیت ویرایش شد.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: commentsQueryKey });
      queryClient.invalidateQueries({ queryKey: myCommentsQueryKey });
      queryClient.invalidateQueries({ queryKey: ["book", bookId] });
    },
  });
}
