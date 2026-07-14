import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedResponse } from "@/shared/types";
import { BookCommentsResponse, ToggleLikeResponse } from "../types";

export const getBookCommentsApi = async (bookId: string, pageParam: number = 1) => {
  const response = await api.get<BookCommentsResponse>(
    `/comments/book/${bookId}?page=${pageParam}&limit=5`,
  );
  return response.data;
};

export const createCommentApi = async (data: any) => {
  const response = await api.post<ApiResponse<Comment>>("/comments/comment", data);
  return response.data;
};

export const updateCommentApi = async ({ commentId, ...data }: any) => {
  const response = await api.patch<ApiResponse<Comment>>(`/comments/comment/${commentId}`, data);
  return response.data;
};

export const deleteCommentApi = async (commentId: string) => {
  const response = await api.delete<ApiResponse<null>>(`/comments/${commentId}`);
  return response.data;
};

export const toggleCommentLikeApi = async (commentId: string) => {
  const response = await api.post<ApiResponse<ToggleLikeResponse>>(`/comments/${commentId}/like`);
  return response.data;
};

export const getMyCommentsApi = async ({ page = 1, limit = 5 }) => {
  const response = await api.get<PaginatedResponse<Comment[]>>(
    `/comments/my-comments?page=${page}&limit=${limit}`,
  );
  return response.data;
};
