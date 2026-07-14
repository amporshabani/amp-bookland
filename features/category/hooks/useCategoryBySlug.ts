import { useQuery } from "@tanstack/react-query";
import { getCategoryBySlugApi } from "../api/api";

export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: ["category", slug],
    queryFn: () => getCategoryBySlugApi(slug),
    staleTime: 1000 * 60 * 30,
    select: (response) => response.data,
  });
}
