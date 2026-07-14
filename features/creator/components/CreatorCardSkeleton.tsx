import { CreatorRole } from "../types";

export function CreatorCardSkeleton({ role }: { role: CreatorRole }) {
  const imageContainerClass =
    role === "publisher"
      ? "w-full h-28 sm:h-32 rounded-xl"
      : "w-24 h-24 sm:w-28 sm:h-28 rounded-full";

  return (
    <div className="bg-card border border-border/40 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 animate-pulse">
      <div className={`${imageContainerClass} bg-muted/60 shrink-0`} />
      <div className="space-y-2 w-full flex flex-col items-center px-1">
        <div className="h-3.5 bg-muted/60 rounded-md w-2/3" />
        <div className="h-2.5 bg-muted/40 rounded-md w-1/2" />
      </div>
    </div>
  );
}
