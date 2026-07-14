"use client";

import Link from "next/link";
import { Logo } from "../common";
import { Button } from "../ui/button";
import { MegaMenu } from "./MegaMenu";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  searchSlot?: React.ReactNode;
  cartSlot?: React.ReactNode;
  userSlot?: React.ReactNode;
}

export function Navbar({ searchSlot, cartSlot, userSlot }: NavbarProps) {
  return (
    <nav
      className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md px-2"
      dir="rtl"
    >
      <div className="lg:container lg:mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 shrink-0">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <Logo />
          </Link>
          <MegaMenu />
        </div>

        {searchSlot && <div className="flex-1 max-w-lg mx-8">{searchSlot}</div>}

        <div className="flex items-center gap-6 shrink-0">
          <div className="hidden xl:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-muted-foreground hover:text-foreground font-normal text-xs"
            >
              <Link href="/about-us">درباره ما</Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-muted-foreground hover:text-foreground font-normal text-xs"
            >
              <Link href="/contact-us">تماس با ما</Link>
            </Button>
          </div>

          <ThemeToggle />
          <div className="h-5 w-px bg-border hidden lg:block" />

          <div className="flex items-center gap-4">
            {cartSlot}
            {userSlot}
          </div>
        </div>
      </div>
    </nav>
  );
}
