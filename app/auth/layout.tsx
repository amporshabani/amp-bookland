"use client";

import { GuestRoute } from "@/shared/components/guards";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <GuestRoute>
      <div className="flex flex-col min-h-full items-center justify-center text-foreground  p-4 transition-colors duration-300">
        <div className="w-full max-w-lg bg-card/40 backdrop-blur-md border border-border/50 p-8 rounded-2xl shadow-xl shadow-foreground/5">
          {children}
        </div>
      </div>
    </GuestRoute>
  );
};

export default AuthLayout;
