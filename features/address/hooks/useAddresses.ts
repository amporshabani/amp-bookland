import { useQuery } from "@tanstack/react-query";
import { getAddressesApi } from "../api/api";

export function useAddresses() {
  return useQuery({
    queryKey: ["addresses"],
    queryFn: getAddressesApi,
    select: (response) => response.data,
  });
}
