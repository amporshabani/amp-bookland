"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useAuth } from "@/shared/hooks";

export function UserButton() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Link href="/auth/login">
        <span>ورود / ثبت‌نام</span>
      </Link>
    );
  }

  return (
    <Link href="/profile">
      <User />
    </Link>
  );
}
