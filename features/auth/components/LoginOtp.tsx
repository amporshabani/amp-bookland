"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { OTP_EXPIRY_TIME_SECONDS } from "@/features/auth/constants";
import { useRequestOtpMutation } from "@/features/auth/hooks/useRequestOtpMutation";
import { RequestOtpInput, requestOtpSchema } from "@/features/auth/schemas/auth.schema";
import { useAuthTempStore } from "@/features/auth/store/useAuthTempStore";
import { SecondaryLogo } from "@/shared/components/common";
import { Button } from "@/shared/components/ui/button";
import TextField from "@/shared/components/ui/TextField";

export function LoginOtp() {
  const email = useAuthTempStore((state) => state.email);
  const setEmailSent = useAuthTempStore((state) => state.setEmailSent);

  const router = useRouter();

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<RequestOtpInput>({
    resolver: zodResolver(requestOtpSchema),
    defaultValues: { email },
  });

  const { mutate: requestOtp, isPending } = useRequestOtpMutation();

  const onSubmit = async (data: RequestOtpInput) => {
    if (data.email === email) {
      router.push("/auth/verify-otp");
      return;
    }

    requestOtp(data, {
      onSuccess: ({ message }) => {
        setEmailSent(data.email, OTP_EXPIRY_TIME_SECONDS);
        router.push("/auth/verify-otp");
        toast.success(message);
      },
      onError: ({ message }) => {
        toast.error(message);
      },
    });
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span>به</span>
          <SecondaryLogo size={90} className="mb-3" />
          <span>خوش آمدید</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          برای ورود یا ثبت‌نام، ایمیل خود را وارد کنید
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="space-y-1">
          <TextField
            placeholder="example@gmail.com"
            name="email"
            register={register}
            LeftIcon={Mail}
            error={errors.email?.message}
            label="ایمیل شما"
            placeholderPosition="text-left"
          />
        </div>

        <Button
          type="submit"
          loading={isPending}
          className="w-full py-6 rounded-xl font-medium text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
        >
          دریافت کد تایید
        </Button>
      </form>
    </div>
  );
}
