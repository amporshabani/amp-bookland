"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "../hooks/useCart";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";

interface CartBadgeProps {
  onlyIcon?: boolean;
  className?: string;
  iconClassName?: string;
}

export function CartBadge({ onlyIcon = false, className, iconClassName }: CartBadgeProps) {
  const { data, isLoading } = useCart();
  const cartItems = data?.items || [];
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const content = (
    <div className={cn("relative flex items-center justify-center", !onlyIcon && "p-2", className)}>
      <ShoppingCart className={cn(iconClassName,"icon-size")} />

      {!isLoading && totalItemsCount > 0 && (
        <span className="absolute -top-0.5 -left-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold font-mono text-primary-foreground shadow-sm border border-background animate-in scale-in duration-200">
          {totalItemsCount}
        </span>
      )}
    </div>
  );

  if (onlyIcon) {
    return content;
  }

  return (
    <Link href="/cart" className="text-muted-foreground hover:text-foreground transition-colors">
      {content}
    </Link>
  );
}
