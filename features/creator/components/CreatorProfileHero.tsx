import Image from "next/image";
import { User, BookOpen, Award, Languages, Building2 } from "lucide-react";
import { Creator } from "../types";

interface CreatorProfileHeroProps {
  creator: Creator;
  totalBooks: number;
}

export function CreatorProfileHero({ creator, totalBooks }: CreatorProfileHeroProps) {
  const RoleIcon =
    creator.role === "author" ? User : creator.role === "translator" ? Languages : Building2;

  const roleLabel =
    creator.role === "author"
      ? "نویسنده برجسته"
      : creator.role === "translator"
        ? "مترجم رسمی"
        : "ناشر کتاب";

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
      <section className="col-span-1 md:col-span-4 flex justify-center md:bg-card md:border md:border-border/40 md:p-6 md:rounded-2xl md:shadow-sm md:sticky md:top-24">
        <div className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-full md:aspect-square md:max-w-70 rounded-full md:rounded-3xl border-4 md:border-2 border-background md:border-primary/20 shadow-xl md:shadow-md overflow-hidden bg-background group">
          {creator.imageUrl ? (
            <Image
              src={creator.imageUrl}
              alt={`پروفایل ${creator.fullName}`}
              fill
              priority
              sizes="(max-width: 768px) 150px, 300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground/40 gap-1 md:gap-2 bg-muted/30">
              <User className="h-8 w-8 sm:h-12 sm:w-12 md:h-16 md:w-16 stroke-1" />
              <span className="text-[10px] sm:text-xs">بدون تصویر</span>
            </div>
          )}
        </div>
      </section>

      <div className="col-span-1 md:col-span-8 space-y-5 sm:space-y-6">
        <article className="space-y-4 text-center md:text-right">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-border/40 pb-4">
            <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
              {creator.fullName}
            </h1>
            <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-xl border border-primary/20 text-xs font-bold w-fit">
              <RoleIcon className="h-4 w-4" />
              <span>{roleLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 bg-muted/40 p-3.5 sm:p-4 rounded-xl border border-border/30 text-xs text-muted-foreground font-medium">
            <div className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-primary" />
              <span>
                تعداد آثار موجود:{" "}
                <strong className="font-mono text-foreground text-sm">{totalBooks}</strong> کتاب
              </span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border/60" />
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-primary" />
              <span>اصالت ادبیات اختصاصی</span>
            </div>
          </div>
        </article>

        <section className="space-y-3 bg-card/40 border border-border/30 p-4 sm:p-5 rounded-2xl">
          <h2 className="text-xs sm:text-sm font-bold text-foreground border-r-4 border-secondary pr-2 text-right">
            درباره زندگی و اندیشه {creator.fullName}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
            {creator.bio || "توضیحات و بیوگرافی برای این شخص ثبت نشده است."}
          </p>
        </section>
      </div>
    </div>
  );
}
