"use client";

import { useMegaMenu, CategoryTree } from "@/features/category";
import { Loader2, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/shared/components/ui/navigation-menu";

export function MegaMenu() {
  const { megaMenuData, isLoading, isError } = useMegaMenu();
  const [activeRoot, setActiveRoot] = useState<CategoryTree | null>(null);
  const [isOpen, setIsOpen] = useState("");

  if (isLoading || isError || !megaMenuData.length)
    return (
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Menu className="h-4 w-4" />
        <span>دسته‌بندی‌ها</span>
        {isLoading && <Loader2 className="animate-spin h-4 w-4" />}
      </div>
    );

  const currentRoot = activeRoot || megaMenuData[0];

  return (
    <NavigationMenu dir="rtl" className="static" value={isOpen} onValueChange={setIsOpen}>
      <NavigationMenuList>
        <NavigationMenuItem value="mega-menu-item">
          <NavigationMenuTrigger
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-transparent data-[state=open]:bg-transparent pointer-events-auto"
            onClick={(e) => {
              setIsOpen(isOpen === "mega-menu-item" ? "" : "mega-menu-item");
            }}
            onPointerMove={(e) => e.preventDefault()}
            onPointerLeave={(e) => e.preventDefault()}
          >
            <Menu className="h-4 w-4" />
            <span>دسته‌بندی‌ها</span>
          </NavigationMenuTrigger>

          <NavigationMenuContent
            className="
              h-112.5 flex overflow-hidden
              w-[calc(100vw-3rem)] md:w-162.5 lg:w-212.5 xl:w-262.5
            "
            onPointerMove={(e) => e.preventDefault()}
            onPointerLeave={(e) => e.preventDefault()}
          >
            <div className="w-1/4 py-2 overflow-y-auto flex flex-col shrink-0 bg-muted/20 border-l border-border">
              {megaMenuData.map((mainCat) => {
                const isSelected = currentRoot._id === mainCat._id;
                return (
                  <Button
                    key={mainCat._id}
                    variant="link"
                    onClick={() => setActiveRoot(mainCat)}
                    onMouseEnter={() => setActiveRoot(mainCat)}
                    className={`w-full justify-start text-right px-4 py-3 text-xs font-semibold rounded-none no-underline hover:no-underline transition-all ${
                      isSelected
                        ? "text-primary bg-background/30"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {mainCat.name}
                  </Button>
                );
              })}
            </div>

            <div className="w-3/4 p-6 overflow-y-auto grid grid-cols-2 lg:grid-cols-3 gap-6 bg-background">
              {currentRoot.children?.map((subCat) => (
                <div key={subCat._id} className="flex flex-col gap-2.5">
                  <Link
                    href={`/categories/${subCat.slug}`}
                    onClick={() => setIsOpen("")}
                    className="font-bold text-xs text-foreground hover:text-primary transition-colors"
                  >
                    {subCat.name}
                  </Link>

                  <div className="flex flex-col gap-2">
                    {subCat.children?.map((childCat) => (
                      <Link
                        key={childCat._id}
                        href={`/categories/${childCat.slug}`}
                        onClick={() => setIsOpen("")}
                        className="text-[11px] text-muted-foreground hover:text-primary transition-colors"
                      >
                        {childCat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {(!currentRoot.children || currentRoot.children.length === 0) && (
                <div className="col-span-full flex items-center justify-center h-full text-xs text-muted-foreground">
                  هیچ زیرمجموعه‌ای یافت نشد.
                </div>
              )}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
