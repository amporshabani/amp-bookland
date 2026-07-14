import { useQuery } from "@tanstack/react-query";
import { getSearchApi } from "../api/api";


export function useSearch(searchQuery: string) {
  return useQuery({
    queryKey: ["search", searchQuery],
    queryFn: () => getSearchApi(searchQuery),
    enabled: searchQuery.trim().length >= 2, 
    select: (response) => response.data,
  });
}