import { useQuery } from "@tanstack/react-query";
import { getCreatorsApi } from "../api/api";
import { CreatorRole, CreatorsQueryParams } from "../types";

export function useCreators(role: CreatorRole, params?: CreatorsQueryParams) {
  return useQuery({
    queryKey: ["creators", params],
    queryFn: () => getCreatorsApi({ ...params, role }),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
  });
}
