import { MapPin, Phone, Mail } from "lucide-react";

export function OrderShippingAddress({ address }: { address: any }) {
  return (
    <div className="bg-muted/20 border border-dashed rounded-xl p-3 text-[11px] text-muted-foreground space-y-2">
      <div className="flex items-center gap-1 font-bold text-foreground text-xs">
        <MapPin className="h-3.5 w-3.5 text-primary" />
        <span>تحویل به: {address.title}</span>
      </div>
      <p className="leading-relaxed text-foreground/90">
        {address.province}، {address.city}، {address.postalAddress}
      </p>
      <div className="grid grid-cols-2 gap-1 pt-1.5 border-t border-border/40 text-[10px]">
        <p>کد پستی: {address.postalCode}</p>
        <p className="text-left">تماس: {address.phoneNumber}</p>
      </div>
    </div>
  );
}