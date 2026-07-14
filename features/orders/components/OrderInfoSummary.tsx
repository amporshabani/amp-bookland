import { Calendar, CreditCard } from "lucide-react";

export function OrderInfoSummary({ order }: { order: any }) {
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString("fa-IR");
  return (
    <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted/30 p-2.5 text-[11px] text-muted-foreground">
      <div className="flex items-center gap-1">
        <Calendar className="h-3.5 w-3.5 text-primary/70" />
        <span>ثبت: {formatDate(order.createdAt)}</span>
      </div>
      <div className="flex items-center gap-1 justify-end">
        <CreditCard className="h-3.5 w-3.5 text-primary/70" />
        <span className={`font-semibold ${order.isPaid ? "text-emerald-600" : "text-destructive"}`}>
          {order.isPaid ? "پرداخت موفق" : "ناموفق"}
        </span>
      </div>
    </div>
  );
}