import { useQuery } from "@tanstack/react-query";
import { getCartApi } from "../api/api";

export function useCart() {
  return useQuery({
    queryKey: ["cart"],
    queryFn: getCartApi,
    staleTime: 1000 * 60 * 5,
    select: (response) => response.data,
  });
}
