import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

interface CartSummaryProps {
  totalPrice: number;
}

export function CartSummary({ totalPrice }: CartSummaryProps) {
  return (
    <div className="bg-card border border-border/50 p-5 rounded-2xl shadow-xs space-y-4 sticky top-24">
      <h2 className="text-xs font-bold text-muted-foreground border-b border-border/40 pb-2">
        خلاصه فاکتور
      </h2>

      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">مبلغ کل کالاها:</span>
        <span className="font-mono font-bold text-foreground">
          {totalPrice.toLocaleString()} تومان
        </span>
      </div>

      <div className="flex items-center justify-between text-xs border-b border-border/30 pb-3">
        <span className="text-muted-foreground">هزینه ارسال:</span>
        <span className="text-emerald-500 font-medium">رایگان</span>
      </div>

      <div className="flex items-center justify-between text-sm font-black pt-1">
        <span>مبلغ قابل پرداخت:</span>
        <span className="font-mono text-primary">{totalPrice.toLocaleString()} تومان</span>
      </div>

      <Button asChild className="w-full h-10 rounded-xl text-xs font-bold gap-1.5 mt-2">
        <Link href="/checkout">
          <span>نهایی کردن خرید</span>
          <ArrowLeft className="icon_size" />
        </Link>
      </Button>
    </div>
  );
}