import { cn } from "@/shared/lib/utils";
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { Providers } from "../providers";
import "./globals.css";

const vazirmatn = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn" });

export const metadata: Metadata = {
  title: {
    default: "بوک لند | فروشگاه آنلاین کتاب",
    template: "%s | بوک لند",
  },
  description: "بوک لند؛ دنیای کتاب‌های شما. خرید آنلاین کتاب با بهترین کیفیت و ارسال سریع.",
  authors: [{ name: "تیم فنی بوک لند" }],
  keywords: ["کتاب", "خرید کتاب", "فروشگاه کتاب", "بوک لند", "ادبیات", "مطالعه"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={cn("antialiased", "font-vazirmatn", vazirmatn.variable)}>
      <body className="h-screen flex flex-col custom-scrollbar">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}