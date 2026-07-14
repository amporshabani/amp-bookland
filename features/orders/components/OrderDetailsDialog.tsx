"use client";

import { useState } from "react";
import { Hash } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/components/ui/dialog";
import { OrderInfoSummary } from "./OrderInfoSummary";
import { OrderItemsList } from "./OrderItemsList";
import { OrderShippingAddress } from "./OrderShippingAddress";

interface OrderDetailsDialogProps {
  order: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDetailsDialog({ order, open, onOpenChange }: OrderDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState<"items" | "shipping">("items");

  const formatPrice = (price: number) => price.toLocaleString("fa-IR") + " تومان";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="rounded-2xl p-5 sm:max-w-md overflow-hidden flex flex-col"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle className="text-sm font-bold text-foreground flex items-center justify-center gap-1.5 border-b pb-2">
            <Hash className="h-4 w-4 text-muted-foreground" />
            <span>جزئیات سفارش {order.trackId || order._id.slice(-6).toUpperCase()}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="w-full flex flex-col pt-2">
          <OrderInfoSummary order={order} />

          <div className="grid w-full grid-cols-2 rounded-xl h-9 p-1 bg-muted/60 my-3">
            <button
              onClick={() => setActiveTab("items")}
              className={`text-xs rounded-lg py-1 transition-all ${
                activeTab === "items"
                  ? "bg-background text-foreground shadow-xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              محصولات ({order.items?.length || 0})
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`text-xs rounded-lg py-1 transition-all ${
                activeTab === "shipping"
                  ? "bg-background text-foreground shadow-xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              اطلاعات ارسال
            </button>
          </div>

          <div className="h-[250px] overflow-y-auto py-1 pr-0.5 space-y-3">
            {activeTab === "items" && (
              <OrderItemsList items={order.items || []} formatPrice={formatPrice} />
            )}

            {activeTab === "shipping" && <OrderShippingAddress address={order.shippingAddress} />}
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-3 mt-4 bg-muted/30 -mx-5 -mb-5 p-4 rounded-b-2xl">
          <span className="text-xs font-bold text-muted-foreground">مبلغ نهایی:</span>
          <span className="text-sm font-black text-primary">{formatPrice(order.totalAmount)}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
