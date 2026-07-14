import { Metadata } from "next";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { HomeContainer } from "@/features/collections/components/HomeContainer";
import { getCollectionsApi } from "@/features/collections/api/api";

export const metadata: Metadata = {
  title: "مرجع تخصصی کتاب‌های روانشناسی و ادبیات",
  description:
    "خرید آنلاین مدرن‌ترین کتاب‌های برتر جهان با ارسال سریع، ضمانت اصالت و بهترین قیمت در فروشگاه کتاب بوک‌لند.",
};

export const revalidate = 60;

export default async function HomePage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["collections-books"],
    queryFn: getCollectionsApi,
  });

  return (
    <main>
      <h1 className="sr-only">فروشگاه آنلاین کتاب بوک‌لند</h1>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <HomeContainer />
      </HydrationBoundary>
    </main>
  );
}
