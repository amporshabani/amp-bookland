import { api } from "@/shared/api/axios";
import { ApiResponse } from "@/shared/types";
import { Wishlist } from "../types";
import { Book } from "@/features/book";

export const getWishlistApi = async () => {
  const response = await api.get<ApiResponse<Wishlist[]>>("/wishlist");
  return response.data;
};

export const toggleWishlistApi = async (bookId: string) => {
  const response = await api.post<ApiResponse<string[]>>("/wishlist/toggle", { bookId });
  return response.data;
};
