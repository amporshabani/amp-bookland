import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedResponse } from "@/shared/types";
import { Collection, CollectionsResponse } from "../types";

export const getCollectionsApi = async () => {
  const response = await api.get<ApiResponse<CollectionsResponse>>("/collections");
  console.log(response.data);
  return response.data;
};

export const getCollectionApi = async (collectionSlug: string, page: number = 1) => {
  const response = await api.get<PaginatedResponse<Collection>>(
    `/collections/${collectionSlug}?page=${page}`,
  );
  return response.data;
};
