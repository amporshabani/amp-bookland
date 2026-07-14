import {
  User,
  Building2,
  Languages,
  Globe,
  Layers,
  FileText,
  Calendar,
  Star,
  MessageSquare,
  Tag,
} from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";
import { Book } from "@/features/book/types";
import Link from "next/link";

interface InfoProps {
  book: Book;
}

export function Info({ book }: InfoProps) {
  return (
    <article className="space-y-4 text-right" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-4">
        <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
          {book.title}
        </h1>
        {!!book.ratingsAverage && (
          <div className="flex items-center gap-3 self-start sm:self-center">
            <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-500 px-2.5 py-1 rounded-xl border border-amber-500/20">
              <Star className="h-4 w-4 fill-current stroke-none" />
              <span className="text-xs font-bold font-mono">{book.ratingsAverage}</span>
            </div>
            {!!book.ratingsQuantity && (
              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                <MessageSquare className="icon_size" />
                از ({book.ratingsQuantity} نظر)
              </span>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 bg-muted/40 p-5 rounded-2xl border border-border/30 text-xs text-muted-foreground font-medium">
        <div className="flex items-center gap-2.5">
          <User className="h-4 w-4 text-primary shrink-0" />
          <span>
            نویسنده:
         <Link href={`/authors/${book.author.slug}`}>
             <strong className="text-foreground text-sm underline">{book.author?.fullName || "ناشناس"}</strong>
         </Link>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Building2 className="h-4 w-4 text-primary shrink-0" />
          <span>
            ناشر:
                     <Link href={`/publishers/${book.publisher.slug}`}>
            <strong className="text-foreground text-sm underline">
              {book.publisher?.fullName || "ناشناس"}
            </strong>
                     </Link>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Languages className="h-4 w-4 text-primary shrink-0" />
          <span>
            مترجم:
            <strong className="text-foreground text-sm">
              {book.translator?.fullName || "اثر اصلی (بدون مترجم)"}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Globe className="h-4 w-4 text-primary shrink-0" />
          <span>
            زبان کتاب: <strong className="text-foreground">{book.language || "فارسی"}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-primary shrink-0" />
          <span>
            نوع جلد: <strong className="text-foreground">{book.coverType || "شومیز"}</strong>
          </span>
        </div>

        {book.tags && book.tags.length > 0 && (
          <div className="flex items-start gap-2.5">
            <Tag className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-wrap gap-1 items-center">
              <span className="ml-1">تگ‌ها:</span>
              {book.tags.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="text-[10px] px-1.5 py-0">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="col-span-1 sm:col-span-2 grid grid-cols-2 gap-3 pt-4 mt-2 border-t border-border/30 text-[11px]">
          <div className="flex items-center gap-1.5">
            <FileText className="icon_size text-muted-foreground/70" />
            <span>
              تعداد صفحات:
              <strong className="font-mono text-foreground">{book.pageCount || "-"}</strong> صفحه
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="icon_size text-muted-foreground/70" />
            <span>
              تاریخ انتشار:
              <strong className="font-mono text-foreground">
                {book.publishedDate
                  ? new Date(book.publishedDate).toLocaleDateString("fa-IR")
                  : "-"}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
