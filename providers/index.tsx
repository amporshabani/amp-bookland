"use client";

import { Footer, Header } from "@/shared/components/layout";
import { Toaster } from "@/shared/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const pathName = usePathname();

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  const authRoutes = pathName?.startsWith("/auth") || pathName === "/auth";

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <Toaster position="top-right" />
        {<Header />}
        <div className="flex-1 flex flex-col lg:container lg:mx-auto">{children}</div>
        {authRoutes ? null : <Footer />}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
