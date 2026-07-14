
export function CategoryCardSkeleton() {
  return (
    <div className="bg-card border border-border/40 p-5 rounded-2xl flex flex-col space-y-4 animate-pulse w-full">
      <div className="w-full h-36 sm:h-40 rounded-xl bg-muted/60" />
      <div className="space-y-2 w-full flex flex-col items-center px-1 text-center">
        <div className="h-4 bg-muted/60 rounded-md w-2/3" />
        <div className="h-3 bg-muted/40 rounded-md w-1/2" />
      </div>
    </div>
  );
}