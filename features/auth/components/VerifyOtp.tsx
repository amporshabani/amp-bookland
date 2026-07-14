"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { KeyRound, SquarePen } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/shared/components/ui/input-otp";
import { useAuthTempStore } from "@/features/auth/store/useAuthTempStore";
import { useVerifyOtpMutation } from "@/features/auth/hooks/useVerifyOtpMutation";
import { VerifyOtpInput, verifyOtpSchema } from "@/features/auth/schemas/auth.schema";
import { ResendOtp } from "./ResendOtp";
import { OTP_EXPIRY_TIME_SECONDS } from "../constants";

export function VerifyOtp() {
  const email = useAuthTempStore((state) => state.email);
  const setNewUserStatus = useAuthTempStore((state) => state.setNewUserStatus);
  const setEmailSent = useAuthTempStore((state) => state.setEmailSent);

  const router = useRouter();

  useEffect(() => {
    if (!email) {
      router.push("/auth/login");
    }
  }, [router, email]);

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<VerifyOtpInput>({
    defaultValues: {
      otp: "",
      email,
    },
    resolver: zodResolver(verifyOtpSchema),
  });

  const { mutate: verifyOtp, isPending } = useVerifyOtpMutation();

  const onSubmit = (data: VerifyOtpInput) => {
    verifyOtp(data, {
      onSuccess: ({ message, data }) => {
        toast.success(message);

        if (data?.isNewUser) {
          setNewUserStatus(true);
          router.replace("/auth/create-profile");
          return;
        }
        setEmailSent("", OTP_EXPIRY_TIME_SECONDS);
        router.replace("/");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="p-3 mb-2 rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">کد تایید را وارد کنید</h1>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-muted-foreground bg-muted/60 border border-border/40 mt-1">
          <span className="font-mono">{email}</span>
          <span className="text-border">|</span>
          <Link
            href="/auth/login"
            className="flex items-center gap-1 font-medium text-primary hover:underline"
          >
            ویرایش <SquarePen />
          </Link>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center w-full gap-2">
          <Controller
            control={control}
            name="otp"
            render={({ field }) => (
              <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
                <InputOTPGroup dir="ltr" className="gap-2">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="w-11 h-12 text-lg font-semibold rounded-lg border-border bg-background/50 focus:ring-2 focus:ring-primary"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            )}
          />

          {errors.otp && (
            <p className="w-full mt-1 text-xs font-medium text-center text-destructive">
              {errors.otp.message}
            </p>
          )}
        </div>

        <div className="w-full pt-2 space-y-4">
          <Button
            type="submit"
            loading={isPending}
            className="w-full py-6 rounded-xl font-medium text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
          >
            تایید و ادامه
          </Button>

          <ResendOtp />
        </div>
      </form>
    </div>
  );
}
