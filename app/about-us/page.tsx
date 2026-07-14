import { SecondaryLogo } from "@/shared/components/common";
import { ShieldCheck, Truck, Users } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "داستان شکل‌گیری بوک‌لند، ارزش‌ها و اهداف ما برای دسترسی آسان و مدرن به برترین کتاب‌های ایران و جهان.",
  openGraph: {
    title: "درباره ما",
    description:
      "داستان شکل‌گیری بوک‌لند، ارزش‌ها و اهداف ما برای دسترسی آسان و مدرن به برترین کتاب‌های ایران و جهان.",
    type: "website",
  },
};

export default function AboutUsPage() {
  return (
    <main className="container mx-auto max-w-4xl py-12 px-4 text-right" dir="rtl">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-foreground flex items-end justify-center gap-2">
            <span> درباره فروشگاه </span> <SecondaryLogo />
          </h1>
          <p className="text-sm text-muted-foreground">
            داستان ما، فرهنگ ما و آرزوهای ما برای کتاب‌خوان‌ها
          </p>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4 text-sm">
          <p>
            فروشگاه آنلاین کتاب <strong>بوک لند</strong> فعالیت خود را با هدف ایجاد دسترسی آسان،
            سریع و مدرن به کتاب‌های برتر ایران و جهان آغاز کرد. ما معتقدیم کتاب خواندن نباید یک کار
            سخت یا خسته‌کننده باشد؛ بلکه باید ابزاری برای رشد، آگاهی و ایجاد لبخند و شادی در زندگی
            روزمره باشد.
          </p>
          <p>
            تمرکز اصلی بوک لند روی گردآوری نفیس‌ترین و معتبرترین ترجمه‌ها از کتاب‌های حوزه
            روانشناسی، توسعه فردی، ادبیات داستانی و مدیریت است تا مخاطب امروز بتواند بهترینِ خود را
            پیدا کند.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          <div className="p-4 border rounded-2xl bg-card text-center space-y-2">
            <ShieldCheck className="h-6 w-6 text-primary mx-auto" />
            <h3 className="text-xs font-bold text-foreground">ضمانت اصالت کتاب</h3>
            <p className="text-[11px] text-muted-foreground">
              همکاری مستقیم با ناشران برتر و معتبر کشور.
            </p>
          </div>
          <div className="p-4 border rounded-2xl bg-card text-center space-y-2">
            <Truck className="h-6 w-6 text-primary mx-auto" />
            <h3 className="text-xs font-bold text-foreground">ارسال سریع و منظم</h3>
            <p className="text-[11px] text-muted-foreground">
              بسته‌بندی ایمن و ارسال به سراسر کشور در کوتاه‌ترین زمان.
            </p>
          </div>
          <div className="p-4 border rounded-2xl bg-card text-center space-y-2">
            <Users className="h-6 w-6 text-primary mx-auto" />
            <h3 className="text-xs font-bold text-foreground">پشتیبانی ۲۴ ساعته</h3>
            <p className="text-[11px] text-muted-foreground">
              همراهی و پاسخگویی به سوالات شما در تمام مراحل خرید.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
