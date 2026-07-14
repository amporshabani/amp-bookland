import { Metadata } from "next";
import { Suspense } from "react";
import { PaymentFailed } from "@/features/orders";

export const metadata: Metadata = {
  title: "پرداخت ناموفق",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-4" dir="rtl">
      <Suspense
        fallback={<p className="text-sm text-muted-foreground">در حال بارگذاری جزئیات پرداخت...</p>}
      >
        <PaymentFailed />
      </Suspense>
    </div>
  );
}
