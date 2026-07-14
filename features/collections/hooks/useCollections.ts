import { useQuery } from "@tanstack/react-query";
import { getCollectionsApi } from "../api/api";

export function useCollections() {
  return useQuery({
    queryKey: ["collections-books"],
    queryFn: getCollectionsApi,
    select: (response) => response.data,
  });
}
