"use client";

import { useState } from "react";
import { useMyOrders } from "@/features/orders/hooks/useMyOrders";
import { EmptyState, ListLoader, TabHeader } from "@/shared/components/common";
import { ClipboardList } from "lucide-react";
import { OrderItem } from "./OrderItem";
import { OrderDetailsDialog } from "./OrderDetailsDialog";
import { Order } from "../types";

export function OrdersTab() {
  const { data, isLoading } = useMyOrders();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const orders = data?.data ?? [];

  if (isLoading) return <ListLoader text="در حال دریافت لیست سفارشات..." />;

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="هنوز هیچ سفارشی ثبت نکرده‌اید"
        description="سفارشات فروشگاهی شما پس از پرداخت در این لیست قرار می‌گیرند."
      />
    );
  }

  const handleOpenDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <TabHeader icon={ClipboardList} title="سفارشات اخیر" />

      <div className="space-y-3">
        {orders.map((order) => (
          <OrderItem key={order._id} order={order} onOpenDetails={() => handleOpenDetails(order)} />
        ))}
      </div>

      {selectedOrder && (
        <OrderDetailsDialog
          order={selectedOrder}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      )}
    </div>
  );
}
