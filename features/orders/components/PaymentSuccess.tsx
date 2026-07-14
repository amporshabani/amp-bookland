"use client";

import { CheckCircle2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export function PaymentSuccess() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const trackId = searchParams.get("trackId");

  return (
    <div className="w-full max-w-md rounded-2xl border bg-card p-6 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <h1 className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">
        پرداخت با موفقیت انجام شد!
      </h1>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        کتاب‌های شما در اسرع وقت آماده و ارسال خواهند شد. از خریدتان سپاسگزاریم.
      </p>

      <div className="my-6 rounded-lg bg-muted/50 p-4 text-right text-sm space-y-2 font-mono">
        <div className="flex justify-between">
          <span className="text-muted-foreground font-sans">شماره سفارش:</span>
          <span className="text-foreground select-all">{orderId || "---"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground font-sans">کد پیگیری تراکنش :</span>
          <span className="text-foreground select-all">{trackId || "---"}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/profile?tab=orders"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ShoppingBag className="h-4 w-4" />
          پیگیری سفارشات
        </Link>
        <Link
          href="/books"
          className="flex items-center justify-center rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          ادامه خرید
        </Link>
      </div>
    </div>
  );
}
