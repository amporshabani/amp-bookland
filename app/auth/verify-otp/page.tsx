import { VerifyOtp } from "@/features/auth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "تایید کد ورود",
  robots: { index: false, follow: false },
};

const VerifyOtpPage = () => {
  return <VerifyOtp />;
};

export default VerifyOtpPage;