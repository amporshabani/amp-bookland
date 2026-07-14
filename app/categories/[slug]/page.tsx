import { BookArchive, getBooksApi, parseBookQueryParams } from "@/features/book";
import { CategoryHeader, getCategoryBySlugApi } from "@/features/category";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams.page) || 1;

  try {
    const categoryRes = await getCategoryBySlugApi(slug);
    const category = categoryRes?.data;

    if (!category) return { title: "دسته‌بندی یافت نشد" };

    let title = `کتاب‌های حوزه ${category.name}`;
    if (page > 1) title += ` - صفحه ${page}`;

    const description = category.description
      ? category.description.slice(0, 160)
      : `خرید آنلاین بهترین و معتبرترین کتاب‌های ${category.name} با تخفیف ویژه و ارسال سریع.${page > 1 ? ` (صفحه ${page})` : ""}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "website",
      },
    };
  } catch {
    return { title: "دسته‌بندی کتاب" };
  }
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const queryClient = new QueryClient();

  const bookParams = parseBookQueryParams({
    ...resolvedSearchParams,
    category: slug,
  });

  const [, categoryRes] = await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["books", bookParams],
      queryFn: () => getBooksApi(bookParams),
    }),
    getCategoryBySlugApi(slug),
  ]);

  const category = categoryRes?.data || {};

  return (
    <main className="container mx-auto p-6" dir="rtl">
      <CategoryHeader category={category} fallbackSlug={slug} />

      <HydrationBoundary state={dehydrate(queryClient)}>
        <BookArchive queryParams={bookParams} />
      </HydrationBoundary>
    </main>
  );
}
