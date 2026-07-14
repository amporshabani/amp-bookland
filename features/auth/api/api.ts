import { api } from "@/shared/api/axios";
import { ApiResponse, User } from "@/shared/types";
import { CompleteProfileInput, LoginInput, RequestOtpInput, VerifyOtpInput } from "../schemas/auth.schema";
import { CompleteProfileResponse, VerifyOtpResponse } from "../types";



export const loginApi = async (data: LoginInput) => {
  const response = await api.post<ApiResponse<User>>("/auth/login", data);
  return response.data;
};

export const requestOtpApi = async (data: RequestOtpInput) => {
  const response = await api.post<ApiResponse<null>>("/auth/request-otp", data);
  return response.data;
};

export const verifyOtpApi = async (data: VerifyOtpInput) => {
  const response = await api.post<ApiResponse<VerifyOtpResponse>>(
    "/auth/verify-otp",
    data,
  );
  return response.data;
};

export const completeProfileApi = async (data: CompleteProfileInput) => {
  const response = await api.put<ApiResponse<CompleteProfileResponse>>("/auth/complete-profile", data);
  return response.data;
};
