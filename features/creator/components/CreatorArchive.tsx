"use client";

import { ArchiveSearch, EmptyState, ListLoader, Pagination } from "@/shared/components/common";
import { Inbox } from "lucide-react";
import { notFound } from "next/navigation";
import { useCreators } from "../hooks/useCreators";
import { CreatorsQueryParams, ROLE_MAP } from "../types";
import { CreatorCard } from "./CreatorCard";

interface CreatorArchiveProps {
  queryParams: CreatorsQueryParams;
}

export function CreatorArchive({ queryParams }: CreatorArchiveProps) {
  const { isLoading, data } = useCreators(queryParams.role, queryParams);

  const creators = data?.data || [];
  const totalPages = data?.totalPages || 1;
  const currentPage = data?.currentPage || 1;
  const currentSearch = queryParams.q || "";

  const currentRoleKey =
    (Object.keys(ROLE_MAP) as Array<keyof typeof ROLE_MAP>).find(
      (k) => ROLE_MAP[k] === queryParams.role,
    ) || notFound();

  if (isLoading) return <ListLoader text="در حال به‌روزرسانی لیست پدیدآورندگان..." />;

  return (
    <div className="space-y-8 text-right" dir="rtl">
      <ArchiveSearch placeholder="جستجوی نام پدیدآورنده..." currentValue={currentSearch} />

      {creators.length === 0 ? (
        <div className="py-8">
          <EmptyState
            icon={Inbox}
            title="هیچ پدیدآورنده‌ای یافت نشد!"
            description="لطفاً عبارت دیگری را جستجو کنید یا فیلترها را تغییر دهید."
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 overflow-auto">
            {creators.map((creator: any) => (
              <CreatorCard
                key={creator._id}
                slug={creator.slug}
                fullName={creator.fullName}
                bio={creator.bio}
                imageUrl={creator.imageUrl}
                role={queryParams.role}
              />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </>
      )}
    </div>
  );
}
