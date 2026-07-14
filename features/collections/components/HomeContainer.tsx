"use client";

import { useCollections } from "../hooks/useCollections";
import { BookVitrines } from "./BookVitrines";
import { CategoryVitrines } from "./CategoryVitrines";
import { PublisherVitrines } from "./PublisherVitrines";
import { BookShelf } from "@/features/book";
import { CategoryShelf } from "@/features/category";
import { PublisherShelf } from "@/features/creator";

export function HomeContainer() {
  const { data, isLoading } = useCollections();


  if (isLoading) {
    return (
      <div className="space-y-16 py-6" dir="rtl">
        <div className="space-y-12">
          <BookShelf title="تخفیف‌های ویژه" seeAllLink="#" isLoading={true} />
          <BookShelf title="مجموعه منتخب" seeAllLink="#" isLoading={true} />
        </div>
        <CategoryShelf title="دسته‌بندی‌های داغ" seeAllLink="#" isLoading={true} />
        <BookShelf title="مجموعه پیشنهادی" seeAllLink="#" isLoading={true} />
        <PublisherShelf title="ناشران برجسته" seeAllLink="#" isLoading={true} />
      </div>
    );
  }

  const discounted = data?.discounted || null;
  const collections = data?.collections || [];
  const featuredCategories = data?.categories || [];
  const featuredPublishers = data?.publishers || [];
  const publisherTitle = data?.publishers[0]?.title || "ناشران برجسته";

  const firstBookCollection = collections[0] || null;
  const secondBookCollection = collections[1] || null;
  const remainingBookCollections = collections.slice(2);

  const hasNoContent =
    !discounted?.length &&
    collections?.length === 0 &&
    featuredCategories?.length === 0 &&
    featuredPublishers?.length === 0;

  if (hasNoContent) {
    return (
      <div className="text-center py-16 border border-dashed rounded-xl max-w-md mx-auto">
        <p className="text-sm text-muted-foreground">
          هنوز هیچ مجموعه‌ای برای نمایش در صفحه اصلی چیده نشده است.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16 py-6" dir="rtl">
      <div className="space-y-12">
        <BookVitrines collection={discounted} />
      </div>

      <BookVitrines collection={firstBookCollection} />

      <CategoryVitrines categories={featuredCategories} />

      {secondBookCollection && <BookVitrines collection={secondBookCollection} />}

      <PublisherVitrines collections={featuredPublishers} title={publisherTitle} />

      {remainingBookCollections.length > 0 && (
        <div className="space-y-12">
          {remainingBookCollections.map((collection: any) => (
            <BookVitrines key={collection._id || collection.slug} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
}
