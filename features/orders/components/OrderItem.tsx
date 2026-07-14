import { Order } from "../types";
import { Badge } from "@/shared/components/ui/badge";

interface OrderItemProps {
  order: Order;
  onOpenDetails: () => void; 
}

export function OrderItem({ order, onOpenDetails }: OrderItemProps) {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case "completed":
      case "ارسال شده":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "pending":
      case "در حال پردازش":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <div className="border border-border/40 p-4 rounded-2xl flex justify-between items-center bg-card shadow-xs hover:border-border/80 transition-all">
      <div className="space-y-1">
        <p className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1">
          <span>کد سفارش:</span>
          <span className="font-mono text-primary tracking-wide">
            #{order._id.slice(-6).toUpperCase()}
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          مبلغ پرداختی:
          <span className="font-mono font-bold text-foreground/80">
            {order.totalAmount.toLocaleString()}
          </span>
          تومان
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${getStatusStyles(order.status)}`}
        >
          {order.status}
        </span>

       
        <Badge onClick={onOpenDetails} className="cursor-pointer hover:bg-primary/90 transition-all">
          مشاهده
        </Badge>
      </div>
    </div>
  );
}