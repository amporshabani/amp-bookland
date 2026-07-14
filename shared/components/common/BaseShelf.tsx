"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import React, { useRef } from "react";

import { ScrollArea, ScrollBar } from "@/shared/components/ui/scroll-area";
import { cn } from "@/shared/lib/utils";
import { Button } from "../ui/button";

interface BaseShelfProps {
  title: string;
  seeAllLink: string;
  seeAllText?: string;
  borderColorClass?: "border-primary" | "border-secondary";
  children: React.ReactNode;
}

export function BaseShelf({
  title,
  seeAllLink,
  seeAllText = "مشاهده همه",
  borderColorClass = "border-secondary",
  children,
}: BaseShelfProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      ) as HTMLElement | null;

      if (scrollContainer) {
        const scrollAmount = direction === "left" ? 340 : -340;

        scrollContainer.scrollBy({
          left: scrollAmount,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div className="space-y-4 text-right relative group/shelf" dir="rtl">
      <div
        className={cn("flex justify-between items-center px-1 border-r-4 pl-2", borderColorClass)}
      >
        <h3 className="text-lg font-bold text-foreground tracking-tight mr-2">{title}</h3>
        <Link
          href={seeAllLink}
          className="text-xs text-primary font-semibold hover:text-primary/80 flex items-center gap-0.5 transition-colors group"
        >
          {seeAllText}
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        </Link>
      </div>

      <div className="relative w-full">
        <Button
          onClick={() => scroll("left")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background border shadow-md p-2 rounded-full text-muted-foreground hover:text-foreground hidden md:flex items-center justify-center transition-all opacity-0 group-hover/shelf:opacity-100 touch-none"
          aria-label="اسلاید بعدی"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        <Button
          onClick={() => scroll("right")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background border shadow-md p-2 rounded-full text-muted-foreground hover:text-foreground hidden md:flex items-center justify-center transition-all opacity-0 group-hover/shelf:opacity-100 touch-none"
          aria-label="اسلاید قبلی"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <ScrollArea
          ref={scrollRef}
          className="w-full whitespace-nowrap pb-3 *:data-radix-scroll-area-viewport:scrollbar-none"
          dir="rtl"
        >
          <div className="flex gap-4 px-1">{children}</div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </div>
    </div>
  );
}
