import { LucideIcon } from "lucide-react";

interface TabHeaderProps {
  icon: LucideIcon;
  title: string;
  iconClassName?: string;
}

export function TabHeader({
  icon: Icon,
  title,
  iconClassName = "text-secondary",
}: TabHeaderProps) {
  return (
    <div
      className="flex items-center gap-1.5 border-r-4 border-secondary pr-2 mb-6 text-right"
      dir="rtl"
    >
      <Icon className={`h-5 w-5 ${iconClassName}`} />
      <h2 className="text-base sm:text-lg font-black text-foreground">{title}</h2>
    </div>
  );
}
