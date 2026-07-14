import { LucideIcon } from "lucide-react";
import { ComponentType, JSX, ReactNode } from "react";

interface EmptyStateProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div
      className="border-2 border-dashed border-border/60 p-16 text-center rounded-2xl bg-card/5 flex flex-col items-center justify-center gap-4 flex-grow"
      dir="rtl"
    >
      <div className="p-4 bg-secondary/10 text-secondary rounded-full">
        <Icon className="h-8 w-8 stroke-[1.5]" />
      </div>
      <div className="space-y-1 max-w-sm mx-auto">
        <p className="text-base font-bold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
