"use client";

import { useQuery } from "@tanstack/react-query";
import { getMyCommentsApi } from "../api/api";

export const useMyComments = ({ page = 1, limit = 5 }: { page?: number; limit?: number }) => {
  return useQuery({
    queryKey: ["my-comments", { page, limit }],
    queryFn: () => getMyCommentsApi({ page, limit }),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    select: (data) => ({ comments: data.data, totalPages: data.totalPages }),
  });
};
