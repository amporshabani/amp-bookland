"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { Logo } from "../common";
import { Button } from "../ui/button";
import { ThemeToggle } from "./ThemeToggle";

interface MobileTopNavbarProps {
  setIsSearchOpen: (open: boolean) => void;
}

export function MobileTopNavbar({ setIsSearchOpen }: MobileTopNavbarProps) {
  return (
    <div
      className="sticky top-0 z-50 flex items-center justify-between w-full border-b border-border bg-background/90 p-3 backdrop-blur-md md:hidden"
      dir="rtl"
    >
      <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
        <Logo />
      </Link>

      <div className="flex items-center gap-1">
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsSearchOpen(true)}
          className="h-9 w-9 text-foreground"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
