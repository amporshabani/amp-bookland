"use client";

import { useMegaMenu } from "@/features/category";
import { X, ChevronLeft } from "lucide-react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { Button } from "@/shared/components/ui/button";

interface CategoryOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryOverlay({ isOpen, onClose }: CategoryOverlayProps) {
  const { megaMenuData, isLoading, isError } = useMegaMenu();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="fixed inset-0 z-50 bg-background flex flex-col md:hidden overflow-hidden"
        dir="rtl"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4 shrink-0">
          <span className="text-base font-bold text-foreground">دسته‌بندی‌ها</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-muted-foreground">درحال بارگذاری...</p>
            </div>
          )}

          {isError && (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-destructive">خطا در دریافت اطلاعات</p>
            </div>
          )}

          {!isLoading && !isError && megaMenuData?.length > 0 && (
            <div className="p-4">
              <Accordion type="single" collapsible className="w-full space-y-2">
                {megaMenuData.map((mainCat) => (
                  <AccordionItem
                    key={mainCat._id}
                    value={mainCat._id}
                    className="border border-border/50 rounded-lg px-4 py-2"
                  >
                    <AccordionTrigger className="text-sm font-bold text-foreground hover:no-underline py-3">
                      {mainCat.name}
                    </AccordionTrigger>

                    <AccordionContent className="pt-2 pb-3">
                      <div className="space-y-3">
                        {mainCat.children && mainCat.children.length > 0 ? (
                          mainCat.children.map((subCat) => (
                            <div
                              key={subCat._id}
                              className="border-b border-muted/30 pb-3 last:border-0"
                            >
                              <Link
                                href={`/categories/${subCat.slug}`}
                                onClick={onClose}
                                className="flex items-center justify-between text-xs font-semibold text-primary hover:text-primary/80 transition-colors mb-2 group"
                              >
                                <span>{subCat.name}</span>
                                <ChevronLeft className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                              </Link>

                              {subCat.children && subCat.children.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-2">
                                  {subCat.children.map((childCat) => (
                                    <Link
                                      key={childCat._id}
                                      href={`/categories/${childCat.slug}`}
                                      onClick={onClose}
                                      className="text-xs text-muted-foreground hover:text-foreground transition-colors py-1.5"
                                    >
                                      {childCat.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-muted-foreground py-2">
                            هیچ زیرمجموعه‌ای برای این دسته وجود ندارد
                          </p>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

          {!isLoading && !isError && (!megaMenuData || megaMenuData.length === 0) && (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-muted-foreground">دسته‌بندی‌ای وجود ندارد</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
