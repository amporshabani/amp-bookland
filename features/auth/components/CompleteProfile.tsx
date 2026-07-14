"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UserCheck } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import TextField from "@/shared/components/ui/TextField";
import { useAuthTempStore } from "@/features/auth/store/useAuthTempStore";
import { useCompleteProfileMutation } from "@/features/auth/hooks/useCompleteProfileMutation";
import { CompleteProfileInput, completeProfileSchema } from "@/features/auth/schemas/auth.schema";

export function CompleteProfile() {
  const router = useRouter();

  const isNewUser = useAuthTempStore((state) => state.isNewUser);
  const email = useAuthTempStore((state) => state.email);
  const reset = useAuthTempStore((state) => state.reset);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CompleteProfileInput>({
    defaultValues: { email },
    resolver: zodResolver(completeProfileSchema),
  });

  useEffect(() => {
    if (!isNewUser) {
      router.push("/");
    }
  }, [router, isNewUser]);

  const { mutate: completeProfile, isPending } = useCompleteProfileMutation();

  const onSubmit = (data: CompleteProfileInput) => {
    completeProfile(data, {
      onSuccess: ({ message }) => {
        router.push("/");
        toast.success(message);
        reset()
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
          <UserCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">تکمیل پروفایل</h1>
        <p className="text-sm text-muted-foreground">
          جهت ادامه فرآیند خرید، لطفاً اطلاعات خود را وارد کنید
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <TextField
          placeholder="شاهرخ"
          label="نام"
          name="firstName"
          register={register}
          error={errors.firstName?.message}
        />
        <TextField
          placeholder="عباسی"
          label="نام خانوادگی"
          name="lastName"
          register={register}
          error={errors.lastName?.message}
        />

        <Button
          type="submit"
          loading={isPending}
          className="w-full mt-2 py-6 rounded-xl font-medium text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
        >
          تایید و ورود
        </Button>
      </form>
    </div>
  );
}
