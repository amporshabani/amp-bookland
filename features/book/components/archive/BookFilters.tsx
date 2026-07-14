"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Input } from "@/shared/components/ui/input";
import { Trash2, SlidersHorizontal } from "lucide-react";
import { SubmitEvent, useEffect, useState } from "react";

import { useFilterParams } from "@/shared/hooks";
import { BookQueryParams } from "../../types";
import { FILTER_CONFIGS } from "./book-filters.config";
import { BookFilterList } from "./BookFilterList";

interface BookFiltersProps {
  queryParams: BookQueryParams;
}

export function BookFilters({ queryParams }: BookFiltersProps) {
  const { updateFilters, resetFilters } = useFilterParams();

  const [priceRange, setPriceRange] = useState({
    minPrice: queryParams.minPrice ?? "",
    maxPrice: queryParams.maxPrice ?? "",
  });

  const minPriceStr = queryParams.minPrice ?? "";
  const maxPriceStr = queryParams.maxPrice ?? "";

  useEffect(() => {
    setPriceRange({
      minPrice: minPriceStr,
      maxPrice: maxPriceStr,
    });
  }, [minPriceStr, maxPriceStr]);

  const handleToggleFilter = (key: keyof BookQueryParams, value: any) => {
    updateFilters({
      ...queryParams,
      [key]: value !== undefined && value !== "" ? value : undefined,
    });
  };

  const handleSubmitPrice = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleToggleFilter("minPrice", priceRange.minPrice ? Number(priceRange.minPrice) : undefined);
    handleToggleFilter("maxPrice", priceRange.maxPrice ? Number(priceRange.maxPrice) : undefined);
  };

  return (
    <div className="space-y-4 h-fit text-right" dir="rtl">
      <div className="flex items-center justify-between border-b border-border/40 pb-3">
        <h3 className="font-bold text-xs text-foreground/90 flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
          تنظیمات فیلتر
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="text-[11px] text-destructive hover:text-destructive hover:bg-destructive/10 px-2 h-7 rounded-lg transition-all flex items-center gap-1"
        >
          <Trash2 className="h-3 w-3" />
          حذف فیلترها
        </Button>
      </div>

      
      <Accordion type="single" collapsible  className="w-full">
        <AccordionItem value="advanced-filters" className="border-none">
          <AccordionTrigger className="text-xs font-bold bg-muted/50 hover:bg-muted/80 px-3 py-2.5 rounded-xl hover:no-underline transition-all border border-border/40 text-foreground/80">
            جستجو و فیلتر پیشرفته کتاب‌ها
          </AccordionTrigger>

          <AccordionContent className="pt-4 pb-1 space-y-4 animate-in fade-in duration-200">
            
            <div
              className="flex items-center gap-2.5 py-2 px-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/20"
              onClick={() => handleToggleFilter("stock", queryParams.stock === 1 ? undefined : 1)}
            >
              <Checkbox
                id="inStock"
                checked={queryParams.stock === 1}
                className="border-border/80 data-[state=checked]:bg-primary data-[state=checked]:border-primary rounded-md pointer-events-none"
              />
              <label
                htmlFor="inStock"
                className="text-xs font-semibold cursor-pointer text-foreground/80 select-none w-full text-right pointer-events-none"
              >
                فقط کتاب‌های موجود
              </label>
            </div>

            
            <Accordion type="multiple" className="w-full space-y-1">
              <AccordionItem value="price" className="border-b border-border/30 px-1">
                <AccordionTrigger className="text-xs font-bold text-foreground/90 py-3 hover:no-underline hover:text-primary transition-colors">
                  محدوده قیمت (تومان)
                </AccordionTrigger>
                <AccordionContent className="pt-1 pb-4 px-0.5">
                  <form onSubmit={handleSubmitPrice} className="space-y-2.5">
                    <Input
                      type="number"
                      placeholder="از قیمت..."
                      value={priceRange.minPrice}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, minPrice: e.target.value }))
                      }
                      className="placeholder:text-right h-9 text-xs text-left px-3 bg-background/50 border-border/70 focus-visible:ring-primary rounded-lg"
                    />
                    <Input
                      type="number"
                      placeholder="تا قیمت..."
                      value={priceRange.maxPrice}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, maxPrice: e.target.value }))
                      }
                      className="placeholder:text-right h-9 text-xs text-left px-3 bg-background/50 border-border/70 focus-visible:ring-primary rounded-lg"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      className="w-full h-8 text-[11px] rounded-lg mt-1"
                    >
                      اعمال قیمت
                    </Button>
                  </form>
                </AccordionContent>
              </AccordionItem>

              {FILTER_CONFIGS.map((config) => {
                const currentSelectedValue = queryParams[config.id as keyof BookQueryParams]
                  ? String(queryParams[config.id as keyof BookQueryParams])
                  : undefined;

                return (
                  <AccordionItem
                    key={config.id}
                    value={config.id}
                    className="border-b border-border/30 px-1"
                  >
                    <AccordionTrigger className="text-xs font-bold text-foreground/90 py-3 hover:no-underline hover:text-primary transition-colors">
                      {config.title}
                    </AccordionTrigger>
                    <AccordionContent className="pt-1 pb-2">
                      <BookFilterList
                        queryKey={config.queryKey}
                        queryFn={config.queryFn}
                        filterKey={config.id}
                        labelKey={config.labelKey}
                        searchPlaceholder={config.searchPlaceholder}
                        selectedValue={currentSelectedValue}
                        onValueChange={(val) =>
                          handleToggleFilter(config.id as keyof BookQueryParams, val)
                        }
                      />
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
