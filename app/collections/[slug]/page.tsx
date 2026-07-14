import React from "react";
import { getCollectionApi } from "@/features/collections";
import { BookCard } from "@/features/book";
import Link from "next/link";
import { Pagination } from "@/shared/components/common";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params, searchParams }: CollectionPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const slug = resolvedParams.slug;
  const page = parseInt(resolvedSearchParams.page || "1", 10);

  try {
    const data = await getCollectionApi(slug, page);
    const collectionTitle = data?.data?.title;

    if (!collectionTitle) return { title: "مجموعه یافت نشد" };

    let title = `مجموعه کتاب‌های ${collectionTitle}`;
    if (page > 1) title += ` - صفحه ${page}`;

    const description = `مشاهده و خرید آنلاین لیست کتاب‌های برگزیده و ویژه‌ در مجموعه "${collectionTitle}" با ضمانت اصالت و ارسال سریع.${page > 1 ? ` (صفحه ${page})` : ""}`;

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
    return { title: "مجموعه کتاب‌های ویژه" };
  }
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const slug = resolvedParams.slug;
  const currentPage = parseInt(resolvedSearchParams.page || "1", 10);

  let data = null;
  try {
    data = await getCollectionApi(slug, currentPage);
  } catch (error) {
    return (
      <div className="container mx-auto px-4 py-20 text-center" dir="rtl">
        <h1 className="text-lg font-bold text-destructive">خطا در بارگذاری مجموعه</h1>
        <p className="text-sm text-muted-foreground mt-2">
          لطفاً بعداً تلاش کنید یا از صحت آدرس مطمئن شوید.
        </p>
      </div>
    );
  }

  const collectionTitle = data?.data?.title || "مشاهده مجموعه";
  const books = data?.data?.books || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <div className="border-b border-border/60 pb-5 mb-8">
        <h1 className="text-xl sm:text-2xl font-black text-foreground">{collectionTitle}</h1>
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((book: any) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground text-center py-20">
          کتابی در این مجموعه یافت نشد.
        </p>
      )}

      <Pagination totalPages={totalPages} currentPage={currentPage} />
    </div>
  );
}
