import { BookArchive, getBooksApi, parseBookQueryParams } from "@/features/book";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Metadata } from "next";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    q?: string;
    category?: string;
    author?: string;
    translator?: string;
    publisher?: string;
    stock?: string;
    hasDiscount?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const page = Number(resolvedParams.page) || 1;
  const searchQuery = resolvedParams.q;
  const hasDiscount = resolvedParams.hasDiscount === "true";

  let title = "مرجع تخصصی کتاب‌های روانشناسی و ادبیات";

  if (searchQuery) {
    title = `نتایج جستجو برای "${searchQuery}"`;
  } else if (hasDiscount) {
    title = "کتاب‌های تخفیف‌دار و ویژه";
  }

  if (page > 1) {
    title += ` - صفحه ${page}`;
  }

  const description = searchQuery
    ? `مشاهده و خرید آنلاین کتاب‌های مرتبط با جستجوی "${searchQuery}" در فروشگاه کتاب بوک‌لند.`
    : `خرید آنلاین مدرن‌ترین کتاب‌های برتر جهان در حوزه روانشناسی، توسعه فردی و ادبیات داستانی با ارسال سریع و ضمانت اصالت در بوک‌لند.${page > 1 ? ` (صفحه ${page})` : ""}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function BooksPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const queryClient = new QueryClient();
  const queryParams = parseBookQueryParams(resolvedParams);

  await queryClient.prefetchQuery({
    queryKey: ["books", queryParams],
    queryFn: () => getBooksApi(queryParams),
  });

  return (
    <main className="container mx-auto p-6">
      <h1 className="sr-only">فروشگاه کتاب | بوک لند</h1>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <BookArchive queryParams={queryParams} />
      </HydrationBoundary>
    </main>
  );
}
