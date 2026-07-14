"use client";

import Loading from "@/app/loading";
import { useAuth } from "@/shared/hooks";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isProfileComplete, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        toast.error("برای دسترسی به این صفحه، ابتدا باید وارد حساب خود شوید.");

        const timer = setTimeout(() => {
          router.replace("/auth/login");
        }, 2000);

        return () => clearTimeout(timer);
      } else if (!isProfileComplete) {

        toast.error?.("لطفاً ابتدا مراحل ثبت نام را کامل کنید.");

        const timer = setTimeout(() => {
          router.replace("/auth/create-profile");
        }, 2000);

        return () => clearTimeout(timer);
      }
    }
  }, [isAuthenticated, isProfileComplete, isLoading, router]);
  if (isLoading || !isAuthenticated || !isProfileComplete) {
    return <Loading />;
  }

  return <>{children}</>;
}
