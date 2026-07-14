import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromCartApi } from "../api/api";
import { toast } from "sonner";
import { Cart, CartItem } from "../types";

export function useRemoveFromCartMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFromCartApi,
    onMutate: async (bookId) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });

      const previousCart = queryClient.getQueryData<{ data: Cart; success: boolean }>(["cart"]);


      if (previousCart?.data) {
        queryClient.setQueryData(["cart"], {
          ...previousCart.data,
          data: {
            items: previousCart.data.items
              .map((item: CartItem) => {
                if (item.book._id === bookId) {
                  return { ...item, quantity: item.quantity - 1 };
                }
                return item;
              })
              .filter((item: CartItem) => item.quantity > 0),
          },
        });
      }

      return { previousCart };
    },
    onError: (error: any, _, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);
      }
      toast.error(error?.response?.data?.message || "خطا در کم کردن از سبد خرید");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onSuccess: (response) => {
      toast.success(response.message || "سبد خرید بروزرسانی شد");
    },
  });
}
