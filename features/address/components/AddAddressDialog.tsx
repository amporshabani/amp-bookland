"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { AddressForm } from "./AddressForm";

export function AddAddressDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="gap-1 rounded-xl text-xs font-semibold">
          <Plus className="icon_size" />
          <span>افزودن آدرس جدید</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-2xl p-5 sm:max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-center text-base font-bold text-foreground">
            ثبت مشخصات آدرس جدید
          </DialogTitle>
        </DialogHeader>
        <div className="pt-2">
          <AddressForm onSuccess={() => setIsOpen(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
