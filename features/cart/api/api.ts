import { api } from "@/shared/api/axios";
import { ApiResponse } from "@/shared/types";
import { Cart } from "../types";

export const getCartApi = async () => {
  const response = await api.get<ApiResponse<Cart>>("/cart");
  return response.data;
};

export const addToCartApi = async (data: { bookId: string; quantity: number }) => {
  const response = await api.post<ApiResponse<Cart>>("/cart/add", data);
  return response.data;
};

export const removeFromCartApi = async (bookId: string) => {
  const response = await api.post<ApiResponse<Cart>>("/cart/remove", { bookId });
  return response.data;
};
