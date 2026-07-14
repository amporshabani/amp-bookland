import { Loader2 } from "lucide-react";

interface ListLoaderProps {
  text: string;
}

export function ListLoader({ text }: ListLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground grow bg-card/10 rounded-2xl border border-border/30 backdrop-blur-sm">
      <Loader2 className="h-7 w-7 animate-spin text-primary" />
      <p className="text-sm font-medium animate-pulse">{text}</p>
    </div>
  );
}
