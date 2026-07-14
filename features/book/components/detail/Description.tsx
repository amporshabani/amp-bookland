"use client";

interface DescriptionProps {
  description?: string;
  authorBio?: string;
}

export function Description({ description, authorBio }: DescriptionProps) {
  return (
    <div className="space-y-6" dir="rtl">
      {authorBio && (
        <section className="p-4 bg-secondary/5 rounded-xl border border-secondary/10 space-y-1.5 text-right">
          <h4 className="text-xs font-bold text-secondary">درباره نویسنده:</h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed text-justify">
            {authorBio}
          </p>
        </section>
      )}

      <section className="space-y-3 bg-card/40 border border-border/30 p-5 rounded-2xl text-right">
        <h2 className="text-sm font-bold text-foreground border-r-4 border-secondary pr-2">
          خلاصه و توضیحات کتاب
        </h2>
     
        {description && (
          <div 
            className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-justify prose prose-sm max-w-none [&&_h1]:text-base [&&_h1]:font-bold [&&_h2]:text-sm [&&_h2]:font-semibold [&&_p]:mt-2"
            dangerouslySetInnerHTML={{ __html: description }} 
          />
        )}
      </section>
    </div>
  );
}