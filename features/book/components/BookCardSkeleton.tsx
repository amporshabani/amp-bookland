export function BookCardSkeleton() {
  return (
    <div className="bg-card border border-border/40 p-3 rounded-2xl flex flex-col h-full shadow-xs animate-pulse">
      <div className="aspect-3/4 w-full bg-muted/60 rounded-xl" />

      <div className="mt-3 text-right space-y-2 px-1 flex flex-col items-end">
        <div className="h-4 bg-muted/60 rounded-md w-3/4" />

        <div className="h-3 bg-muted/40 rounded-md w-1/2" />
      </div>

      <div className="pt-3 mt-4 border-t border-border/40 space-y-3">
        <div className="flex justify-between items-center px-1">
          <div className="h-4 bg-muted/60 rounded-md w-1/3" />
        </div>

        <div className="w-full flex items-center justify-between gap-3 pt-1">
          <div className="h-9 bg-muted/50 rounded-xl flex-grow" />

          <div className="h-9 bg-muted/50 rounded-xl w-10 shrink-0" />
        </div>
      </div>
    </div>
  );
}
