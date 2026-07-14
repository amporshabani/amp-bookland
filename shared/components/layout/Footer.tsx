import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo, SecondaryLogo } from "../common";

export function Footer() {
  return (
    <footer className="w-full bg-card border-t border-border/40 pt-12 mt-20 text-right" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-border/40">
          <div className="space-y-3">
            <div className="flex items-start gap-1 text-primary font-black text-lg">
              <Logo /> / 
              <span>فروشگاه</span>
              <SecondaryLogo size={55}/>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              مرجع تخصصی تهیه و ارسال مدرن‌ترین کتاب‌های برتر جهان در حوزه روانشناسی، ادبیات و توسعه
              فردی. با ما کتاب‌خوانی را شادتر تجربه کنید.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
              دسترسی سریع
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link href="/books" className="hover:text-primary transition-colors">
                  همه کتاب‌ها
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-primary transition-colors">
                  دسته‌بندی‌ها
                </Link>
              </li>
              <li>
                <Link href="/profile?tab=orders" className="hover:text-primary transition-colors">
                  پیگیری سفارش
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
              راهنمای مشتریان
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link href="/about-us" className="hover:text-primary transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-primary transition-colors">
                  تماس با ما
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  حریم خصوصی و قوانین (404 page)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
              ارتباط با بوک لند
            </h4>
            <ul className="space-y-2.5 text-xs text-muted-foreground font-mono">
              <li className="flex items-center gap-2 font-sans">
                <MapPin className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                <span>تهران، میدان انقلاب، خیابان کارگر شمالی</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                <span dir="ltr">+98 21 8888 4444</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                <span className="font-sans">info@bookland.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-[11px] text-muted-foreground font-medium">
          <p>© {new Date().getFullYear()} فروشگاه بوک لند. تمامی حقوق مادی و معنوی محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
