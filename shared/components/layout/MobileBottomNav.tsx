"use client";

import { Home, Grid, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { useAuth } from "@/shared/hooks";

interface MobileBottomNavProps {
  onCategoryClick: () => void;
}

export function MobileBottomNav({ onCategoryClick }: MobileBottomNavProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div
      className="fixed bottom-0 inset-x-0 h-16 border-t border-border bg-background/95 backdrop-blur-md z-40 flex items-center justify-around px-2 md:hidden"
      dir="rtl"
    >
      <Button
        variant="ghost"
        asChild
        className="flex flex-col items-center gap-1 h-full w-16 text-muted-foreground hover:text-foreground hover:bg-transparent"
      >
        <Link href="/">
          <Home className="h-5 w-5" />
          <span className="text-xs font-medium">خانه</span>
        </Link>
      </Button>

      <Button
        variant="ghost"
        onClick={onCategoryClick}
        className="flex flex-col items-center gap-1 h-full w-16 text-muted-foreground hover:text-foreground hover:bg-transparent"
      >
        <Grid className="h-5 w-5" />
        <span className="text-xs font-medium">دسته‌بندی‌ها</span>
      </Button>

      <Button
        variant="ghost"
        asChild
        className="flex flex-col items-center gap-1 h-full w-16 text-muted-foreground hover:text-foreground hover:bg-transparent"
      >
        <Link href="/cart">
          <ShoppingBag className="h-5 w-5" />
          <span className="text-xs font-medium">سبد خرید</span>
        </Link>
      </Button>

      <Button
        variant="ghost"
        asChild
        className="flex flex-col items-center gap-1 h-full w-16 text-muted-foreground hover:text-foreground hover:bg-transparent"
      >
        {isAuthenticated ? (
          <Link href="/profile">
            <User className="h-5 w-5" />
            <span className="text-xs font-medium">پروفایل</span>
          </Link>
        ) : (
          <Link href="/auth/login" className="text-xs">
            <User className="h-5 w-5" />
            <span className="text-xs font-medium">ورود | ثبت نام</span>
          </Link>
        )}
      </Button>
    </div>
  );
}
