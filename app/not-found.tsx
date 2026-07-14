import Link from "next/link";
import { MoveRight, Home, Search } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { NotFoundLogo } from "@/shared/components/common/NotFoundLogo";

export default function NotFound() {
  return (
    <div
      className="min-h-[85vh] w-full flex flex-col items-center justify-center p-4 text-center bg-background select-none animate-in fade-in duration-300"
      dir="rtl"
    >
      <NotFoundLogo />

      <div className="space-y-3 max-w-lg px-2 mt-10">
        <h2 className="text-xl sm:text-2xl font-black text-foreground">
          ما کل کتابفروشی رو گشتیم، ولی این صفحه نبود!
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          صفحه‌ای که به دنبالش می‌گردید احتمالاً لای قفسه‌ها گم شده یا فصلش به پایان رسیده است.
          نگران نباشید، بیایید با هم به قفسه‌های اصلی برگردیم.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 w-full max-w-xs sm:max-w-md justify-center">
        <Button
          asChild
          variant="default"
          className="w-full sm:w-auto h-10 px-6 rounded-xl font-bold text-xs gap-2 shadow-xs group"
        >
          <Link href="/" replace>
            <Home className="h-4 w-4" />
            <span>بازگشت به صفحه اصلی</span>
            <MoveRight size={17} className="mr-1 transition-transform group-hover:-translate-x-1" />
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="w-full sm:w-auto h-10 px-6 rounded-xl font-semibold text-xs gap-2 border-border/60 hover:bg-muted text-muted-foreground hover:text-foreground"
        >
          <Link href="/books" replace>
            <Search className="h-4 w-4" />
            <span>جستجوی کتاب‌ها</span>
          </Link>
        </Button>
      </div>

      <div className="mt-16 pt-4 border-t border-border/20 w-full max-w-30">
        <p className="text-[10px] font-mono text-muted-foreground/50 tracking-wider">Book land / بوک لند</p>
      </div>
    </div>
  );
}
