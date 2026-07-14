import { ProtectedRoute } from "@/shared/components/guards";
import { TabsLayout } from "@/shared/components/common";
import { LayoutDashboard } from "lucide-react";
import { InfoTab } from "@/features/profile";
import { CommentTab } from "@/features/comment";
import { AddressTab } from "@/features/address";
import { OrdersTab } from "@/features/orders";
import { WishlistTab } from "@/features/wishlist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "حساب کاربری",
  description: "داشبورد اختصاصی شما در بوک لند؛ مدیریت سفارشات و اطلاعات شخصی.",
};

export default function ProfilePage() {
  const tabs = [
    { id: "info", label: "اطلاعات کاربری", component: <InfoTab /> },
    { id: "orders", label: "سفارشات", component: <OrdersTab /> },
    { id: "wishlist", label: "علاقه‌مندی‌ها", component: <WishlistTab /> },
    { id: "address", label: "آدرس‌ها", component: <AddressTab /> },
    { id: "my-comments", label: "نظرات من", component: <CommentTab /> },
  ];

  return (
    <ProtectedRoute>
      <main className="py-6 sm:py-10 space-y-4 text-right" dir="rtl">
        <div className="flex items-center gap-2 px-4 sm:px-6 text-foreground">
          <LayoutDashboard className="h-5 w-5 text-muted-foreground" />
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">داشبورد حساب کاربری</h1>
        </div>

        <TabsLayout tabs={tabs} />
      </main>
    </ProtectedRoute>
  );
}
