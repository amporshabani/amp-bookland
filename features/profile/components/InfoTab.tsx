"use client";

import { EmptyState, ListLoader, TabHeader } from "@/shared/components/common";
import { useAuth } from "@/shared/hooks";
import { Mail, ShieldAlert, User } from "lucide-react";

export function InfoTab() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <ListLoader text="در حال بارگذاری اطلاعات حساب..." />;
  }

  if (!user) {
    return (
      <EmptyState
        icon={ShieldAlert}
        title="خطا در دریافت اطلاعات"
        description="متاسفانه مشکلی در بارگذاری اطلاعات حساب کاربری شما پیش آمده است. لطفا دوباره تلاش کنید."
      />
    );
  }

  return (
    <div className="space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <TabHeader icon={User} title="اطلاعات حساب کاربری" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border/50 flex items-center gap-3 shadow-xs">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
            <User className="h-4 w-4" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="text-[11px] text-muted-foreground block">نام و نام خانوادگی</span>
            <strong className="text-xs sm:text-sm text-foreground font-bold block truncate">
              {user.firstName} {user.lastName}
            </strong>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border/50 flex items-center gap-3 shadow-xs">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
            <Mail className="h-4 w-4" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="text-[11px] text-muted-foreground block">آدرس ایمیل</span>
            <strong
              className="text-xs sm:text-sm text-foreground font-mono font-bold block truncate text-left"
              dir="ltr"
            >
              {user.email}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
