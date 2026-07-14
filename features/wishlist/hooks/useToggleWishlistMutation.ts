import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleWishlistApi } from "../api/api";
import { toast } from "sonner";
import { Book } from "@/features/book";

export function useToggleWishlistMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (book: Book) => toggleWishlistApi(book._id),

    onMutate: async (newBook) => {
      await queryClient.cancelQueries({ queryKey: ["wishlist"] });

      const previousWishlist = queryClient.getQueryData<{ data: Book[]; success: boolean }>([
        "wishlist",
      ]);

      console.log(previousWishlist);

      if (previousWishlist) {
        const isExist = previousWishlist.data.some((book: any) => book._id === newBook._id);

        const updatedData = isExist
          ? previousWishlist.data.filter((book: any) => book._id !== newBook._id)
          : [...previousWishlist.data, newBook];

        queryClient.setQueryData(["wishlist"], updatedData);
      }

      return { previousWishlist };
    },

    onError: (_error, _newBook, context) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(["wishlist"], context.previousWishlist);
      }
      toast.error("خطا در به‌روزرسانی لیست علاقه‌مندی‌ها");
    },

    onSuccess: (response) => {
      toast.success(response.message || "لیست علاقه‌مندی‌ها به‌روزرسانی شد.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}
