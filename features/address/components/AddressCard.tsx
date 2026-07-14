"use client";

import { MapPin, Trash2, Phone } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils"; 
import { Address } from "@/features/address/types";

interface AddressCardProps {
  address: Address;
  onDelete?: (id: string) => void;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

export function AddressCard({ address, onDelete, onSelect, isSelected }: AddressCardProps) {
  return (
    <div
      onClick={() => onSelect?.(address._id)}
      dir="rtl" 
      className={cn(
        "flex justify-between items-start p-4 border rounded-xl bg-card transition-all duration-200 text-right",
        onSelect && "cursor-pointer hover:bg-muted/40",
        isSelected ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border/60"
      )}
    >
      <div className="flex items-start gap-3 space-y-1.5">
        <div 
          className={cn(
            "p-2 rounded-lg mt-0.5",
            isSelected ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          )}
        >
          <MapPin className="h-4 w-4" />
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-bold text-foreground">{address.title}</p>
          <p className="text-xs leading-relaxed sm:text-sm text-muted-foreground">
            {address.province}، {address.city}، {address.postalAddress}
          </p>
          <div className="flex flex-wrap items-center pt-0.5 gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground/80">
            <span className="flex items-center gap-1">
              <span className="opacity-60">کد پستی:</span>
              <span className="font-mono">{address.postalCode}</span>
            </span>
            <span className="opacity-30">|</span>
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3 opacity-60" />
              <span className="font-mono">{address.phoneNumber}</span>
            </span>
          </div>
        </div>
      </div>

      {onDelete && (
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-destructive hover:bg-destructive/10 rounded-lg gap-1 shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(address._id);
          }}
        >
          <Trash2 className="icon_size" />
          <span className="text-xs hidden sm:inline">حذف</span>
        </Button>
      )}
    </div>
  );
}