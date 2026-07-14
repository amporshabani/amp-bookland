import { ProtectedRoute } from "@/shared/components/guards";
import { CartList } from "@/features/cart";
import { ShoppingBag } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "مدیریت سبد خرید و نهایی‌سازی سفارش در فروشگاه کتاب بوک‌لند",
  robots: { index: false, follow: false },
};

const CartPage = () => {
  return (
    <ProtectedRoute>
      <main className="container mx-auto p-4 sm:p-6 max-w-5xl space-y-6 text-right" dir="rtl">
        <div className="flex items-center gap-2 border-r-4 border-primary pr-2">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-black text-foreground">سبد خرید شما</h1>
        </div>

        <CartList />
      </main>
    </ProtectedRoute>
  );
};

export default CartPage;
