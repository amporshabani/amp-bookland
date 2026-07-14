import { CompleteProfile } from "@/features/auth";

export const metadata = {
  title: "تکمیل اطلاعات کاربری | بوک‌لند",
  robots: { index: false, follow: false },
};

const page = () => {
  return <CompleteProfile />;
};

export default page;
