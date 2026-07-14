"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";

import { Input } from "@/shared/components/ui/input";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useDebounce } from "@/shared/hooks";
import { useSearch } from "@/features/book/hooks/useSearch";
import { SearchResultsList } from "./SearchResultsList";

export function SearchInput() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  
  const debouncedTerm = useDebounce(searchTerm, 400);
  const { data: searchResults = [], isFetching } = useSearch(debouncedTerm);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsOpen(searchTerm.trim().length >= 2);
  }, [searchTerm]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      router.push(`/books?search=${encodeURIComponent(searchTerm.trim())}`);
      setIsOpen(false);
      setSearchTerm("");
    }
  };

  const handleItemClick = () => {
    setSearchTerm("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md mx-auto" dir="rtl">
      <div className="relative flex items-center">
        <Input
          type="text"
          placeholder="جستجوی کتاب، نویسنده، ناشر..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => searchTerm.trim().length >= 2 && setIsOpen(true)}
          className="h-10 text-xs pl-10 pr-4 bg-card/60 border border-border/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-xl transition-all w-full placeholder:text-muted-foreground/80"
        />
        <div className="absolute left-3.5 text-muted-foreground/60 pointer-events-none">
          {isFetching ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
          ) : (
            <Search className="h-4 w-4 stroke-2" />
          )}
        </div>
      </div>

      {isOpen && searchTerm.trim().length >= 2 && (
        <div className="absolute top-full right-0 left-0 mt-2 bg-card/95 border border-border/70 rounded-xl shadow-xl backdrop-blur-md z-50 p-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
          <ScrollArea className="max-h-64 flex flex-col" dir="rtl">
            <div className="p-1">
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
  );
}