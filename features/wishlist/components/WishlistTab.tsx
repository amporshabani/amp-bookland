"use client";

import { WishlistItem } from "@/features/wishlist/components/WishlistItem";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { EmptyState, ListLoader, TabHeader } from "@/shared/components/common";
import { Heart } from "lucide-react";

export function WishlistTab() {
  const { data: wishlist = [], isLoading } = useWishlist();

  if (isLoading) return <ListLoader text="در حال بارگذاری لیست علاقه‌مندی‌ها..." />;

  if (wishlist.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="لیست علاقه‌مندی‌های شما خالی است"
        description="با کلیک روی آیکون قلب در صفحه هر کتاب، می‌توانید آن را به این لیست اضافه کنید."
      />
    );
  }

  return (
    <div className="space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <TabHeader
        icon={Heart}
        title="کتاب‌های مورد علاقه"
        iconClassName="text-secondary fill-current"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {wishlist.map((book) => (
          <WishlistItem key={book._id} book={book} />
        ))}
      </div>
    </div>
  );
}
