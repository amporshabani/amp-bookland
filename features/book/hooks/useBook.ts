import { useQuery } from "@tanstack/react-query";
import { getBookBySlugApi } from "../api/api";

export function useBook(slug: string) {
  return useQuery({
    queryKey: ["book", slug],
    queryFn: () => getBookBySlugApi(slug),
    enabled: !!slug,
  });
}
