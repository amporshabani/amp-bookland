import z from "zod";
import { requiredString } from "@/shared/lib/requiredString";

export const login = z.object({
  email: requiredString("ایمیل الزامی است", "email"),
  password: requiredString("رمز عبور الزامی است").min(6, {
    error: "رمز عبور باید حداقل ۶ کاراکتر باشد",
  }),
});

export const requestOtpSchema = z.object({
  email: requiredString("ایمیل الزامی است", "email"),
});

export const verifyOtpSchema = z.object({
  email: requiredString("ایمیل الزامی است", "email"),

  otp: requiredString("کد تایید الزامی است")
    .length(6, { error: "کد تایید باید دقیقاً ۶ رقم باشد" })
    .regex(/^[0-9]+$/, { error: "کد تایید فقط باید شامل اعداد باشد" }),
});

export const completeProfileSchema = z.object({
  email: requiredString("ایمیل الزامی است", "email"),
  firstName: requiredString("نام الزامی است")
    .min(2, { error: "نام باید حداقل ۲ کاراکتر باشد" })
    .max(50, { error: "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد" })
    .trim(),
  lastName: requiredString("نام خانوادگی الزامی است")
    .min(2, { error: "نام خانوادگی باید حداقل ۲ کاراکتر باشد" })
    .max(50, { error: "نام خانوادگی نمی‌تواند بیشتر از ۵۰ کاراکتر باشد" })
    .trim(),
});

export type LoginInput = z.infer<typeof login>;
export type RequestOtpInput = z.infer<typeof requestOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type CompleteProfileInput = z.infer<typeof completeProfileSchema>;
