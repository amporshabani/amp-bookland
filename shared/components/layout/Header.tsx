"use client";

import { CartBadge } from "@/features/cart";
import { UserButton } from "@/features/profile";
import { useState } from "react";
import { MobileBottomNav } from "./MobileBottomNav";
import { MobileTopNavbar } from "./MobileTopNavbar";
import { Navbar } from "./Navbar";
import { SearchOverlay, SearchInput } from "@/features/book";
import { CategoryOverlay } from "@/features/category";

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  return (
    <>
      <div className="hidden md:block">
        <Navbar searchSlot={<SearchInput />} cartSlot={<CartBadge />} userSlot={<UserButton />} />
      </div>

      <MobileTopNavbar setIsSearchOpen={setIsSearchOpen} />

      <MobileBottomNav onCategoryClick={() => setIsCategoryOpen(true)} />

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <CategoryOverlay isOpen={isCategoryOpen} onClose={() => setIsCategoryOpen(false)} />
    </>
  );
}
