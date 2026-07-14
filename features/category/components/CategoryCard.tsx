import Link from "next/link";
import Image from "next/image";
import { type LucideIcon } from "lucide-react";

interface CategoryCardProps {
  href: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  fallbackIcon: LucideIcon;
}

export function CategoryCard({
  href,
  title,
  subtitle,
  imageUrl,
  fallbackIcon: Icon,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block space-y-4 bg-card border border-border/40 hover:border-border/80 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      <div className="w-full h-36 sm:h-40 rounded-xl border border-border/30 bg-muted/30 shadow-inner overflow-hidden flex items-center justify-center relative group-hover:brightness-95 transition-all">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center text-muted-foreground/30">
            <Icon className="h-12 w-12 stroke-[1.2]" />
          </div>
        )}
      </div>

      <div className="space-y-1.5 px-1 text-center">
        <h4 className="text-sm sm:text-base font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors duration-200">
          {title}
        </h4>
        {subtitle && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
            {subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}