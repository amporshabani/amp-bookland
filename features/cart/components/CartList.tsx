"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { useCart } from "../hooks/useCart";
import { useAddToCartMutation } from "../hooks/useAddToCartMutation";
import { useRemoveFromCartMutation } from "../hooks/useRemoveFromCartMutation";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartList() {
  const { data: cart, isLoading } = useCart();
  const { mutate: addToCart } = useAddToCartMutation();
  const { mutate: removeFromCart } = useRemoveFromCartMutation();


  const items = cart?.items || [];

  const totalPrice = items.reduce((acc, item) => acc + item.book.price * item.quantity, 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-xs text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
        <span>در حال بارگذاری سبد خرید...</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border/60 rounded-2xl bg-card/40 space-y-4">
        <p className="text-sm text-muted-foreground">سبد خرید شما در حال حاضر خالی است.</p>
        <Button asChild size="sm" className="rounded-xl text-xs">
          <Link href="/books">مشاهده کتاب‌ها و خرید</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-8 space-y-3">
        {items.map((item) => (
          <CartItem
            key={item._id}
            item={item}
            onAdd={(bookId) => addToCart({ bookId, quantity: 1 })}
            onRemove={(bookId) => removeFromCart(bookId)}
          />
        ))}
      </div>

      <div className="md:col-span-4">
        <CartSummary totalPrice={totalPrice} />
      </div>
    </div>
  );
}
