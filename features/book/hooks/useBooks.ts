import { useQuery } from "@tanstack/react-query";
import { getBooksApi } from "../api/api";
import { BookQueryParams } from "../types";

export function useBooks(params?: BookQueryParams) {
  return useQuery({
    queryKey: ["books", params],
    queryFn: () => getBooksApi(params),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
  });
}

