import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addToCartApi, getCartApi } from "../api/api";
import { toast } from "sonner";
import { Cart, CartItem } from "../types";

export function useAddToCartMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCartApi,
    onMutate: async ({ bookId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });

      const previousCart = queryClient.getQueryData<{ data: Cart; success: boolean }>(["cart"]);

      console.log(previousCart);

      if (previousCart) {
        queryClient.setQueryData(["cart"], {
          ...previousCart,
          data: {
            ...previousCart.data,
            items: previousCart.data.items.map((item: CartItem) =>
              item.book._id === bookId
                ? { ...item, quantity: item.quantity + (quantity || 1) }
                : item,
            ),
          },
        });
      }

      return { previousCart };
    },

    onError: (error: any, variables, context) => {
      console.log(error);
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);
      }
      toast.error(error?.response?.data?.message || "خطا در افزودن به سبد خرید");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onSuccess: (response) => {
      toast.success(response.message || "به سبد خرید اضافه شد");
    },
  });
}
