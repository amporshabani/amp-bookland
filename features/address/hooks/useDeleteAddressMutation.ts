import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAddressApi } from "../api/api";
import { toast } from "sonner";
import { Address } from "../types";

export function useDeleteAddressMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAddressApi,

    onMutate: async (addressId) => {
      await queryClient.cancelQueries({ queryKey: ["addresses"] });

      const previousAddresses = queryClient.getQueryData<Address[]>(["addresses"]);

      if (previousAddresses) {
        queryClient.setQueryData<Address[]>(
          ["addresses"],
          previousAddresses.filter((address) => address._id !== addressId),
        );
      }

      return { previousAddresses };
    },

    onError: (_error, _addressId, context) => {
      if (context?.previousAddresses) {
        queryClient.setQueryData(["addresses"], context.previousAddresses);
      }
      toast.error("خطا در حذف آدرس");
    },
    onSuccess: (response) => {
      toast.success(response.message || "آدرس حذف شد");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}
