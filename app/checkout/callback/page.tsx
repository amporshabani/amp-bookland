"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function PaymentCallbackPage() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const status = params.get("status");

    const isSuccess = status === "1" || params.has("trackId");

    const targetPath = isSuccess
      ? `/checkout/success?${params.toString()}`
      : `/checkout/failed?${params.toString()}`;

    window.location.href = targetPath;
  }, [searchParams]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-4" dir="rtl">
      <div className="animate-pulse text-sm text-muted-foreground">
        در حال تایید تراکنش و بازگشت به سایت...
      </div>
    </div>
  );
}
