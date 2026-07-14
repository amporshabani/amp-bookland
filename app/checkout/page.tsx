"use client";

import { AddAddressDialog, AddressList } from "@/features/address";
import { CheckoutButton } from "@/features/orders";
import { ProtectedRoute } from "@/shared/components/guards";
import { Metadata } from "next";
import { useState } from "react";


export default function Checkout() {
  const [selectedAddressId, setSelectedAddressId] = useState("");

  return (
    <ProtectedRoute>
      <main className="py-8" dir="rtl">
        <div className="space-y-6 p-4 max-w-2xl mx-auto bg-card border rounded-2xl shadow-xs">
          <h1 className="text-xl font-bold border-b pb-3 text-foreground">
            انتخاب آدرس و تسویه حساب
          </h1>

          <AddressList
            mode="select"
            selectedId={selectedAddressId}
            onSelect={setSelectedAddressId}
          />

          <div className="pt-2 flex justify-start items-center">
            <AddAddressDialog />
          </div>

          <div className="pt-4 border-t">
            <CheckoutButton addressId={selectedAddressId} />
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
