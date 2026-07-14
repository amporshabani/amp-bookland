import { useQuery } from "@tanstack/react-query";
import { getCategoriesApi } from "../api/api";
import { CategoryParams } from "../types";

export function useCategories({ q = "", page = 1, limit = 12, parentId }: CategoryParams = {}) {
  return useQuery({
    queryKey: ["categories", { q, page, limit, parentId }],

    queryFn: () => getCategoriesApi({ q, page, limit, parentId }),

    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}
