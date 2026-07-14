import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrderApi } from "../api/api";
import { toast } from "sonner";

interface CreateOrderResponse {
  message?: string;
  data?: {
    paymentUrl?: string;
    orderId?: string;
  };
}

export function useCreateOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation<CreateOrderResponse, Error, string>({
    mutationFn: createOrderApi, 

    onSuccess: async (response) => {
      if (response?.data?.paymentUrl) {
        toast.success("در حال انتقال به درگاه پرداخت...");

        await queryClient.invalidateQueries({ queryKey: ["cart"] });

        window.location.href = response.data.paymentUrl;
      } else {
        toast.success(response.message || "سفارش شما با موفقیت ثبت شد.");
        await queryClient.invalidateQueries({ queryKey: ["cart"] });
      }
    },

    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "خطا در ثبت سفارش. لطفاً مجدداً تلاش کنید.";

      toast.error(errorMessage);
    },
  });
}
