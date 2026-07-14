import { api } from "@/shared/api/axios";
import { PaginatedResponse } from "@/shared/types";
import { Creator, CreatorParams, CreatorResponse, CreatorsQueryParams } from "../types";

export const getCreatorsApi = async (params?: CreatorsQueryParams) => {
  const response = await api.get<PaginatedResponse<Creator[]>>("/creators", {
    params,
  });
  return response.data;
};

export const getCreatorBySlugApi = async ({ slug, page = 1 }: CreatorParams) => {
  const response = await api.get<CreatorResponse>(`/creators/${slug}`, {
    params: { page },
  });
  return response.data;
};
