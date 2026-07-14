import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedResponse } from "@/shared/types";
import { Category, CategoryParams } from "../types";

export const getCategoriesApi = async (params: CategoryParams = {}) => {
  const response = await api.get<PaginatedResponse<Category[]>>("/categories", {
    params,
  });
  return response.data;
};

export const getCategoryBySlugApi = async (slug: string) => {
  const response = await api.get<ApiResponse<Category>>(`/categories/${slug}`);
  return response.data;
};
