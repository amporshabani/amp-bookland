"use client";

import { Button } from "@/shared/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import { useAddToCartMutation } from "../hooks/useAddToCartMutation";
import { useAuth } from "@/shared/hooks";
import { toast } from "sonner";

interface AddToCartButtonProps {
  bookId: string;
  stock: number;
}

export function AddToCartButton({ bookId, stock }: AddToCartButtonProps) {
  const { mutate: addToCart, isPending } = useAddToCartMutation();

  const { isAuthenticated } = useAuth();

  const handleAdd = () => {
    if (!isAuthenticated) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید.");
      return;
    }
    addToCart({ bookId, quantity: 1 });
  };

  const isOutOfStock = stock === 0;

  return (
    <Button
      onClick={handleAdd}
      disabled={isOutOfStock || isPending}
      className="w-full text-xs h-9 rounded-xl transition-all"
    >
      {isPending ? (
        <span className="text-[10px] sm:text-xs">...</span>
      ) : isOutOfStock ? (
        <span className="text-[10px] sm:text-xs">ناموجود</span>
      ) : (
        <>
          <span className="hidden sm:inline">افزودن به سبد خرید</span>
          <span className="sm:hidden flex items-center gap-1">
            <Plus className="icon_size" />
            <ShoppingCart className="icon_size" />
          </span>
        </>
      )}
    </Button>
  );
}
