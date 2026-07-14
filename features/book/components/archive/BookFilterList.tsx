"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";

import { Checkbox } from "@/shared/components/ui/checkbox";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useDebounce } from "@/shared/hooks";
import { cn } from "@/shared/lib/utils";

interface FilterItem {
  _id: string;
  slug: string;
  [key: string]: any;
}

interface BookFilterListProps {
  queryKey: string;
  queryFn: (search: string) => Promise<{ data: FilterItem[] }>;
  filterKey: string;
  labelKey: string;
  searchPlaceholder: string;
  selectedValue: string | undefined;
  onValueChange: (value: string | undefined) => void;
}

export function BookFilterList({
  queryKey,
  queryFn,
  filterKey,
  labelKey,
  searchPlaceholder,
  selectedValue,
  onValueChange,
}: BookFilterListProps) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const { data, isFetching } = useQuery({
    queryKey: [queryKey, debouncedSearch],
    queryFn: () => queryFn(debouncedSearch),
    placeholderData: keepPreviousData,
  });

  const list = data?.data || [];

  return (
    <div className="space-y-3 pb-2 text-right" dir="rtl">
      <div className="relative flex items-center">
        <Input
          type="text"
          placeholder={searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 text-xs pl-8 pr-3 bg-background/50 border-border/70 focus-visible:ring-primary rounded-lg transition-all w-full"
        />
        <div className="absolute left-2.5 text-muted-foreground/60">
          {isFetching ? (
            <Loader2 className="icon_size animate-spin text-primary" />
          ) : (
            <Search className="icon_size" />
          )}
        </div>
      </div>

      <ScrollArea className="h-44 pr-1 pl-2" dir="rtl">
        <div className="space-y-2.5 pl-1">
          {list.length === 0 && !isFetching ? (
            <span className="text-xs text-muted-foreground/80 block py-3 text-center bg-muted/30 rounded-lg border border-dashed border-border/40">
              آیتمی یافت نشد
            </span>
          ) : (
            list.map((item) => {
              const isChecked = selectedValue === item.slug;

              return (
                <div
                  key={item._id}
                  onClick={() => onValueChange(isChecked ? undefined : item.slug)}
                  className={cn(
                    "flex items-center gap-2.5 py-1 px-2 rounded-lg transition-colors group cursor-pointer border",
                    isChecked
                      ? "bg-primary/5 border-primary/10"
                      : "hover:bg-muted/50 border-transparent",
                  )}
                >
                  <Checkbox
                    id={`${filterKey}-${item._id}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => onValueChange(checked ? item.slug : undefined)}
                    className="border-border/80 data-[state=checked]:bg-primary data-[state=checked]:border-primary rounded-md"
                    onClick={(e) => e.stopPropagation()}
                  />

                  <Label
                    htmlFor={`${filterKey}-${item._id}`}
                    className={cn(
                      "text-xs font-medium cursor-pointer select-none transition-colors w-full text-right",
                      isChecked
                        ? "text-primary font-semibold"
                        : "text-foreground/80 group-hover:text-foreground",
                    )}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item[labelKey]}
                  </Label>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
