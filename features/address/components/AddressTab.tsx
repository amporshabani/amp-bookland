"use client";

import { MapPin } from "lucide-react";
import { TabHeader } from "@/shared/components/common";
import { AddAddressDialog, AddressList } from "@/features/address";

export function AddressTab() {
  return (
    <div className="space-y-5 text-right" dir="rtl">
      <div className="flex justify-between items-start border-b border-border/40 pb-2">
        <TabHeader icon={MapPin} title="آدرس‌های من" iconClassName="text-primary" />
        <div className="mt-1">
          <AddAddressDialog />
        </div>
      </div>

      <AddressList mode="view" />
    </div>
  );
}
