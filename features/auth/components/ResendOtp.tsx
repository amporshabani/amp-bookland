"use client";

import { useEffect, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { useAuthTempStore } from "@/features/auth/store/useAuthTempStore";
import { useRequestOtpMutation } from "@/features/auth/hooks/useRequestOtpMutation";
import { OTP_EXPIRY_TIME_SECONDS } from "@/features/auth/constants";

export function ResendOtp() {
  const email = useAuthTempStore((state) => state.email);
  const otpExpiresAt = useAuthTempStore((state) => state.otpExpiresAt);
  const setOtpExpiresAt = useAuthTempStore((state) => state.setOtpExpiresAt);

  const [timeLeft, setTimeLeft] = useState(0);
  const { mutate: resendOtp, isPending } = useRequestOtpMutation();

  useEffect(() => {
    const calc = () => {
      if (!otpExpiresAt) return 0;
      const diff = Math.round((otpExpiresAt - Date.now()) / 1000);
      return diff > 0 ? diff : 0;
    };

    setTimeLeft(calc());

    const interval = setInterval(() => {
      const t = calc();
      setTimeLeft(t);
      if (t <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [otpExpiresAt]);

  const handleResend = () => {
    if (timeLeft > 0 || !email) return;

    resendOtp(
      { email },
      {
        onSuccess: () => {
          setOtpExpiresAt(OTP_EXPIRY_TIME_SECONDS);
        },
      },
    );
  };

  if (timeLeft > 0) {
    return (
      <p className="text-xs font-medium text-center text-muted-foreground">
        ارسال مجدد کد تا{" "}
        <span className="font-mono font-semibold text-foreground">
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
        </span>{" "}
        دیگر
      </p>
    );
  }

  return (
    <Button
      loading={isPending}
      variant="link"
      onClick={handleResend}
      className="w-full text-xs font-medium transition-colors text-primary hover:text-primary/80"
      disabled={isPending}
      type="button"
    >
      ارسال مجدد کد
    </Button>
  );
}
