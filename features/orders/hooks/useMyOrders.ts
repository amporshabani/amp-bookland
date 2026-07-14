import { useQuery } from "@tanstack/react-query";
import { getMyOrdersApi } from "../api/api";

export function useMyOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: getMyOrdersApi,
  });
}
