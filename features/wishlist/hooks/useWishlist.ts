import { useQuery } from "@tanstack/react-query";
import { getWishlistApi } from "../api/api";

export function useWishlist() {
  return useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlistApi,
    staleTime: 1000 * 60 * 15,
    select: (response) => response.data,
  });
}
