import { Folder } from "lucide-react";

interface CategoryHeaderProps {
  category: {
    name?: string;
    description?: string;
  };
  fallbackSlug: string;
}

export function CategoryHeader({ category, fallbackSlug }: CategoryHeaderProps) {
  const title = category.name || fallbackSlug.replace("-", " ");

  return (
    <div className="flex flex-col gap-2 border-b border-border/40 pb-6 text-right">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-secondary/10 text-secondary">
          <Folder className="h-5 w-5" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-foreground">
          کتاب‌های دسته‌بندی: {title}
        </h1>
      </div>

      {category.description && (
        <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed mt-1 mr-10">
          {category.description}
        </p>
      )}
    </div>
  );
}
