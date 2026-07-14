"use client";

import { Input } from "@/shared/components/ui/input";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { useFilterParams } from "@/shared/hooks/useFilterParams";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

interface ArchiveSearchProps {
  placeholder?: string;
  queryParamKey?: string;
  currentValue?: string;
}

export function ArchiveSearch({
  placeholder = "جستجو...",
  queryParamKey = "q",
  currentValue = "",
}: ArchiveSearchProps) {
  const { updateFilters } = useFilterParams();
  const [searchTerm, setSearchTerm] = useState(currentValue);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  console.log(queryParamKey,debouncedSearchTerm);

  useEffect(() => {
    if (currentValue !== searchTerm) {
      setSearchTerm(currentValue);
    }
  }, [currentValue]);

  useEffect(() => {
    if (debouncedSearchTerm !== currentValue) {
      updateFilters({
        [queryParamKey]: debouncedSearchTerm ? debouncedSearchTerm : undefined,
        page: undefined,
      });
    }
  }, [debouncedSearchTerm, queryParamKey, currentValue]);

  const handleClear = () => {
    setSearchTerm("");
    updateFilters({ [queryParamKey]: undefined, page: undefined });
  };

  return (
    <div className="relative w-full text-right mb-5" dir="rtl">
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
        <Search className="h-4 w-4" />
      </div>

      <Input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full h-10 pr-9 pl-9 text-xs bg-background border-border/70 focus-visible:ring-primary rounded-xl transition-all"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
