import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAddressApi } from "../api/api";
import { toast } from "sonner";
import { Address } from "../types";

export function useCreateAddressMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAddressApi,

    onMutate: async (newAddress) => {
      await queryClient.cancelQueries({
        queryKey: ["addresses"],
      });

      const previousAddresses = queryClient.getQueryData<{ success: boolean; data: Address[] }>([
        "addresses",
      ]);

      console.log(previousAddresses);

      if (previousAddresses) {
        queryClient.setQueryData(
          ["addresses"],
          [...previousAddresses.data, { ...newAddress, _id: `temp-${Date.now()}` } as Address],
        );
      }

      return { previousAddresses };
    },

    onError: (_error, _newAddress, context) => {
      if (context?.previousAddresses) {
        queryClient.setQueryData(["addresses"], context.previousAddresses);
      }
      toast.error("خطا در ثبت آدرس");
    },
    onSuccess: (response) => {
      toast.success(response.message || "آدرس با موفقیت ثبت شد");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}
