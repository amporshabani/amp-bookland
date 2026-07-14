"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useDebounce } from "@/shared/hooks";
import { useSearch } from "@/features/book/hooks/useSearch";
import { SearchResultsList } from "./SearchResultsList";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedTerm = useDebounce(searchTerm, 400);
  const { data: searchResults = [], isFetching } = useSearch(debouncedTerm);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setSearchTerm("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      router.push(`/books?search=${encodeURIComponent(searchTerm.trim())}`);
      onClose();
    }
  };

  const handleItemClick = () => {
    setSearchTerm("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="fixed inset-0 z-50 h-screen w-screen bg-background flex flex-col"
          dir="rtl"
        >
          <div className="flex items-center gap-3 p-4 border-b border-border/40 bg-card/40 backdrop-blur-md">
            <button
              onClick={onClose}
              type="button"
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors shrink-0"
              aria-label="بستن"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex-1 relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                placeholder="جستجوی کتاب، نویسنده، ناشر..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full h-11 pr-11 pl-4 text-xs sm:text-sm bg-muted/50 border border-border/60 rounded-xl focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/70"
              />
              <div className="absolute right-4 text-muted-foreground/60 pointer-events-none">
                {isFetching ? (
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                ) : (
                  <Search className="h-4 w-4 stroke-2" />
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {searchTerm.trim().length < 2 ? (
              <div className="space-y-2">
                <p className="text-xs font-bold text-foreground/80">جستجوهای اخیر</p>
                <div className="text-xs sm:text-sm text-muted-foreground/80 py-3 border-t border-border/10">
                  هنوز جستجویی انجام نشده است.
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-bold text-muted-foreground">نتایج جستجو</p>
                <ScrollArea className="h-[calc(100vh-140px)] w-full" dir="rtl">
                  <div className="pl-2">
                    <SearchResultsList
                      isFetching={isFetching}
                      results={searchResults}
                      onItemClick={handleItemClick}
                    />
                  </div>
                </ScrollArea>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
