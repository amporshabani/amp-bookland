import { api } from "@/shared/api/axios";
import { ApiResponse } from "@/shared/types";
import { Order } from "../types";

export const getMyOrdersApi = async () => {
  const response = await api.get<ApiResponse<Order[]>>("/orders/my-orders");
  return response.data;
};

export const createOrderApi = async (addressId: string) => {
  const response = await api.post<ApiResponse<{ order: Order; paymentUrl: string }>>(
    "/orders/checkout",
    { addressId },
  );
  return response.data;
};
