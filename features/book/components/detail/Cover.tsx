import Image from "next/image";
import { BookOpen } from "lucide-react";

interface CoverProps {
  imageUrl?: string;
  title: string;
}

export function Cover({ imageUrl, title }: CoverProps) {
  return (
    <section className="md:col-span-4 flex flex-col items-center justify-center bg-card border border-border/40 p-6 rounded-2xl shadow-sm md:sticky md:top-24 z-10 w-full">
      <div className="relative w-full aspect-3/4 rounded-xl border border-border/20 shadow-md overflow-hidden bg-background group">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`کاور کتاب ${title}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground/40 gap-2">
            <BookOpen className="h-12 w-12 stroke-[1.2]" />
            <span className="text-xs">بدون تصویر کاور</span>
          </div>
        )}
      </div>
    </section>
  );
}
