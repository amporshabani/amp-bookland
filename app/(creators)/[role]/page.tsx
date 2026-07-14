import { CreatorArchive, getCreatorsApi, ROLE_MAP, UrlRole } from "@/features/creator";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ role: string }>;
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { role } = await params;
  const resolvedSearchParams = await searchParams;
  const dbRole = ROLE_MAP[role as UrlRole];

  if (!dbRole) return { title: "صفحه یافت نشد" };

  const labels: Record<string, string> = {
    author: "نویسندگان برجسته",
    translator: "مترجمین رسمی",
    publisher: "ناشرین کتاب",
  };

  const roleLabel = labels[dbRole] || "پدیدآورندگان";
  const page = Number(resolvedSearchParams.page) || 1;
  const searchQuery = resolvedSearchParams.q;

  let title = `لیست ${roleLabel}`;
  if (searchQuery) title = `نتایج جستجو برای "${searchQuery}" در ${roleLabel}`;
  if (page > 1) title += ` - صفحه ${page}`;

  const description = searchQuery
    ? `مشاهده آثار و اطلاعات مربوط به نتایج جستجوی "${searchQuery}" در میان ${roleLabel} فروشگاه کتاب بوک‌لند.`
    : `آرشیو و لیست کامل ${roleLabel}، زندگینامه، آثار و کتاب‌های منتشر شده آن‌ها را در فروشگاه کتاب بوک‌لند دنبال کنید.${page > 1 ? ` (صفحه ${page})` : ""}`;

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

export default async function CreatorsPage({ params, searchParams }: PageProps) {
  const { role } = await params;
  const resolvedSearchParams = await searchParams;

  const dbRole = ROLE_MAP[role as UrlRole];
  if (!dbRole) notFound();

  const queryClient = new QueryClient();

  const queryParams = {
    role: dbRole,
    page: Number(resolvedSearchParams.page) || 1,
    q: resolvedSearchParams.q || undefined,
  };

  await queryClient.prefetchQuery({
    queryKey: ["creators", queryParams],
    queryFn: () => getCreatorsApi(queryParams),
  });

  const titleLabels: Record<string, string> = {
    author: "لیست نویسندگان برجسته",
    translator: "لیست مترجمین رسمی",
    publisher: "لیست ناشرین و انتشارات",
  };

  return (
    <main className="container mx-auto p-4 sm:p-6 space-y-6 max-w-6xl" dir="rtl">
      <h1 className="text-xl font-black border-r-4 border-primary pr-2 text-foreground">
        {titleLabels[dbRole] || "لیست پدیدآورندگان"}
      </h1>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <CreatorArchive queryParams={queryParams} />
      </HydrationBoundary>
    </main>
  );
}
