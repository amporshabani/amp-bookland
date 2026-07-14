import { SecondaryLogo } from "@/shared/components/common";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Mail, Phone, Clock, MessageSquare } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباطی، آدرس و شماره تلفن‌های پشتیبانی فروشگاه بوک لند.",
};

export default function ContactUsPage() {
  return (
    <main className="container mx-auto max-w-5xl py-12 px-4 text-right" dir="rtl">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-foreground flex items-end justify-center gap-2">
            <span> تماس با </span>
            <SecondaryLogo />
          </h1>
          <p className="text-sm text-muted-foreground">
            شنیدن صدای شما، باعث دلگرمی تیم پشتیبانی ماست
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-4">
          <div className="space-y-4">
            <div className="flex items-center gap-4 border p-4 rounded-2xl bg-card">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">شماره تماس پشتیبانی</h3>
                <p className="text-xs text-muted-foreground font-mono mt-0.5" dir="ltr">
                  +98 21 8888 4444
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border p-4 rounded-2xl bg-card">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">پست الکترونیک</h3>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">info@bookland.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border p-4 rounded-2xl bg-card">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">ساعات پاسخگویی</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  شنبه تا پنجشنبه از ساعت ۹:۰۰ الی ۱۸:۰۰
                </p>
              </div>
            </div>
          </div>

          <div className="border p-5 rounded-2xl bg-card/50 space-y-4 xl:col-span-2">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-primary" />
              <span>ارسال پیام مستقیم</span>
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              انتقادات، پیشنهادات یا پیام‌های خود را از این طریق برای مدیریت بوک لند ارسال فرمایید.
            </p>
            <Input placeholder="ایمیل" />
            <Textarea
              className="w-full rounded-lg border border-input bg-transparent px-3 py-2.5 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="متن پیام خود را اینجا بنویسید..."
              rows={4}
            />
            <Button>ارسال پیام</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
