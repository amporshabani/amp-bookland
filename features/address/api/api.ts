import { api } from "@/shared/api/axios";
import { ApiResponse } from "@/shared/types";
import { Address } from "../types";
import { CreateAddressInput } from "../schemas/address.schema";

export const getAddressesApi = async () => {
  const response = await api.get<ApiResponse<Address[]>>("/address");
  return response.data;
};

export const createAddressApi = async (data: CreateAddressInput) => {
  const response = await api.post<ApiResponse<Address>>("/address", data);
  return response.data;
};

export const deleteAddressApi = async (id: string) => {
  const response = await api.delete<ApiResponse<null>>(`/address/${id}`);
  return response.data;
};
