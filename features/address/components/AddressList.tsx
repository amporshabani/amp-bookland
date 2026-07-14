"use client";

import { useAddresses } from "@/features/address/hooks/useAddresses";
import { useDeleteAddressMutation } from "@/features/address/hooks/useDeleteAddressMutation";
import { EmptyState, ListLoader } from "@/shared/components/common";
import { MapPin } from "lucide-react";
import { AddressCard } from "./AddressCard";

interface AddressListProps {
  mode?: "view" | "select";
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export function AddressList({ mode = "view", selectedId, onSelect }: AddressListProps) {
  const { data: addresses = [], isLoading } = useAddresses();
  const { mutate: deleteAddress } = useDeleteAddressMutation();

  if (isLoading) {
    return <ListLoader text="در حال بارگذاری آدرس‌های شما..." />;
  }

  if (addresses?.length === 0) {
    return (
      <EmptyState
        icon={MapPin}
        title="هنوز هیچ آدرسی ثبت نکرده‌اید"
        description="برای ثبت سفارش و ارسال دقیق مرسولات، لطفا آدرس محل تحویل را وارد کنید."
      />
    );
  }

  return (
    <div className="space-y-3 text-right" dir="rtl">
      {addresses?.map((address) => (
        <AddressCard
          key={address._id}
          address={address}
          onDelete={mode === "view" ? (id) => deleteAddress(id) : undefined}
          onSelect={mode === "select" ? onSelect : undefined}
          isSelected={selectedId === address._id}
        />
      ))}
    </div>
  );
}
