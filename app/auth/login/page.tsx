import { LoginOtp } from "@/features/auth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ورود یا ثبت‌نام",
  description: "ورود به حساب کاربری در فروشگاه کتاب بوک‌لند",
  robots: { index: false, follow: false },
};

const LoginOtpPage = () => {
  return <LoginOtp />;
};

export default LoginOtpPage;
