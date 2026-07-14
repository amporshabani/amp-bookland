"use client";

import { ArrowRight, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export function PaymentFailed() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const orderId = searchParams.get("orderId");

  const getReasonMessage = (statusCode: string | null) => {
    switch (statusCode) {
      case "3":
        return "پرداخت به درخواست شما لغو شد.";
      case "4":
        return "شماره کارت وارد شده نامعتبر است.";
      case "5":
        return "موجودي حساب شما کافی نیست.";
      default:
        return "عملیات پرداخت با خطا مواجه شد. در صورت کسر وجه، مبلغ تا ۷۲ ساعت آینده به حساب شما بازمی‌گردد.";
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border bg-card p-6 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <XCircle className="h-8 w-8" />
      </div>

      <h1 className="text-2xl font-bold text-destructive">پرداخت ناموفق بود</h1>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed px-2">
        {getReasonMessage(status)}
      </p>

      {orderId && (
        <div className="mt-4 rounded-lg bg-muted/40 p-2 text-center text-xs font-mono text-muted-foreground">
          شناسه سفارش: <span className="select-all font-bold text-foreground/80">{orderId}</span>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-2">
        <Link
          href="/checkout"
          className="flex items-center justify-center gap-2 rounded-xl bg-destructive px-4 py-2.5 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90"
        >
          تلاش مجدد برای پرداخت
        </Link>
        <Link
          href="/cart"
          className="flex items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به سبد خرید
        </Link>
      </div>
    </div>
  );
}
