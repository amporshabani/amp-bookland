"use client";

import { Button } from "@/shared/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";

export type TabContent = {
  id: string;
  label: string;
  component: React.ReactNode;
};

type Props = {
  tabs: TabContent[];
};

export function TabsLayout({ tabs }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || tabs[0]?.id;

  const handleTabChange = (tabId: string) => {
    router.push(`/profile?tab=${tabId}`, { scroll: false });
  };

  return (
    <div
      className="lg:container lg:mx-auto p-4 sm:p-6 flex flex-col md:flex-row gap-8 text-right"
      dir="rtl"
    >
      <ScrollArea
        dir="rtl"
        className="w-full md:w-56 border-b md:border-b-0 md:border-r border-border/50 pb-4 md:pb-0 md:pr-4"
      >
        <div className="flex flex-row md:flex-col gap-1.5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                variant={isSelected ? "default" : "ghost"}
                className={`justify-start px-4 h-9 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                  isSelected
                    ? "shadow-sm font-bold"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </Button>
            );
          })}
        </div>

        <ScrollBar orientation="horizontal" className="md:hidden" />
      </ScrollArea>

      <main className="flex-1 w-full lg:mx-auto lg:max-w-4xl min-h-87.5 bg-card/20 md:bg-transparent rounded-2xl p-1 md:p-0">
        {tabs.find((t) => t.id === activeTab)?.component}
      </main>
    </div>
  );
}
