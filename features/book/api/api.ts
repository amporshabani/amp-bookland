import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedResponse } from "@/shared/types";
import { Book, BookQueryParams } from "../types";

export const getBooksApi = async (params?: BookQueryParams) => {
  const response = await api.get<PaginatedResponse<Book[]>>("/books", { params });
  return response.data;
};

export const getBookBySlugApi = async (slug: string) => {
  const response = await api.get<ApiResponse<Book>>(`/books/${slug}`);
  return response.data;
};

export const getSearchApi = async (searchQuery: string) => {
  const response = await api.get<ApiResponse<Book[]>>(`/books/search?q=${searchQuery}`);
  return response.data;
};
