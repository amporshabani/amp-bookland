import { CategoryArchive, getCategoriesApi } from "@/features/category";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const page = Number(resolvedParams.page) || 1;
  const searchQuery = resolvedParams.q;

  let title = "دسته‌بندی‌های موضوعی کتاب";
  let description =
    "آرشیو و لیست کامل موضوعات و دسته‌بندی‌های کتاب‌های ادبیات، روانشناسی، توسعه فردی، مدیریت و فلسفه.";

  if (searchQuery) {
    title = `نتایج جستجو برای موضوع "${searchQuery}"`;
    description = `مشاهده و دسترسی به دسته‌بندی‌ها و موضوعات کتاب مرتبط با عبارت "${searchQuery}".`;
  }

  if (page > 1) {
    title += ` - صفحه ${page}`;
  }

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

export default async function CategoriesPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const queryClient = new QueryClient();

  const queryParams = {
    page: Number(resolvedParams.page) || 1,
    q: resolvedParams.q || undefined,
    limit: 12,
    parentId: "null" as const,
  };

  await queryClient.prefetchQuery({
    queryKey: ["categories", queryParams],
    queryFn: () => getCategoriesApi(queryParams),
  });

  return (
    <main className="container mx-auto p-6" dir="rtl">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <CategoryArchive queryParams={queryParams} />
      </HydrationBoundary>
    </main>
  );
}
