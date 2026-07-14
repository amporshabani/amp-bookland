"use client";

import { Button } from "@/shared/components/ui/button";
import { useCreateOrderMutation } from "../hooks/useCreateOrderMutation";

interface CheckoutButtonProps {
  addressId: string;
}

export  function CheckoutButton({ addressId }: CheckoutButtonProps) {
  const { mutate: checkout, isPending: isCheckingOut } = useCreateOrderMutation();

  const isButtonDisabled = !addressId || isCheckingOut;

  const handleCheckout = () => {
    if (!addressId) return;
    checkout(addressId);
  };

  return (
    <Button 
      onClick={handleCheckout} 
      disabled={isButtonDisabled}
      className="w-full py-6 text-base font-bold rounded-xl"
    >
      {isCheckingOut ? "در حال انتقال به درگاه پرداخت..." : "تایید و پرداخت نهایی سفارش"}
    </Button>
  );
}