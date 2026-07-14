import { ApiResponse, GetMeResponse, User } from "../types";
import { api } from "./axios";

export const getMeApi = async () => {
  const response = await api.get<ApiResponse<GetMeResponse>>("/auth/me");
  return response.data;
};
