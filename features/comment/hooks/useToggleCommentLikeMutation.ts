import { InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleCommentLikeApi } from "../api/api";
import { ApiResponse } from "@/shared/types";
import { toast } from "sonner";
import { Comment } from "../types";

type TreeComment = Comment & { replies?: Comment[] };

export function useToggleCommentLikeMutation({
  bookId,
  currentUserId,
}: {
  bookId: string;
  currentUserId: string;
}) {
  const queryClient = useQueryClient();
  const commentsQueryKey = ["comments", bookId];

  return useMutation({
    mutationFn: toggleCommentLikeApi,

    onMutate: async (commentId: string) => {
      await queryClient.cancelQueries({ queryKey: commentsQueryKey });
      await queryClient.cancelQueries({ queryKey: ["my-comments"] });

      const previousComments =
        queryClient.getQueryData<InfiniteData<ApiResponse<TreeComment[]>>>(commentsQueryKey);

      const toggleLikesArray = (likes: string[]) => {
        const hasLiked = likes.includes(currentUserId);
        return hasLiked ? likes.filter((id) => id !== currentUserId) : [...likes, currentUserId];
      };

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
                  if (comment._id === commentId) {
                    return { ...comment, likes: toggleLikesArray(comment.likes) };
                  }

                  if (comment.replies && comment.replies.length > 0) {
                    return {
                      ...comment,
                      replies: comment.replies.map((reply) =>
                        reply._id === commentId
                          ? { ...reply, likes: toggleLikesArray(reply.likes) }
                          : reply,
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

      queryClient.setQueriesData({ queryKey: ["my-comments"] }, (oldData: any) => {
        if (!oldData || !oldData.data) return oldData;

        const updateLikes = (list: any[]) =>
          list.map((c) => (c._id === commentId ? { ...c, likes: toggleLikesArray(c.likes) } : c));

        return {
          ...oldData,
          data: Array.isArray(oldData.data)
            ? updateLikes(oldData.data)
            : oldData.data.comments
              ? { ...oldData.data, comments: updateLikes(oldData.data.comments) }
              : oldData.data,
        };
      });

      return { previousComments };
    },

    onError: (_error, _commentId, context) => {
      if (context?.previousComments) {
        queryClient.setQueryData(commentsQueryKey, context.previousComments);
      }
      toast.error("خطا در اعمال لایک");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: commentsQueryKey });
      queryClient.invalidateQueries({ queryKey: ["my-comments"] });
    },
  });
}
