import { Metadata } from "next";
import { Suspense } from "react";
import { PaymentSuccess } from "@/features/orders";

export const metadata: Metadata = {
  title: "پرداخت موفقیت‌آمیز",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-4" dir="rtl">
      <Suspense
        fallback={<p className="text-sm text-muted-foreground">در حال بارگذاری رسید پرداخت...</p>}
      >
        <PaymentSuccess />
      </Suspense>
    </div>
  );
}
