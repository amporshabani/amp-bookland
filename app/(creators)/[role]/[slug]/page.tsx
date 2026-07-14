import { BookCard } from "@/features/book";
import { getCreatorBySlugApi, ROLE_MAP, UrlRole } from "@/features/creator";
import { Pagination } from "@/shared/components/common";
import { Award, BookOpen, Building2, FileText, Inbox, Languages, User } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

interface CreatorPageProps {
  params: Promise<{ role: string; slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: CreatorPageProps): Promise<Metadata> {
  const { role, slug } = await params;
  const dbRole = ROLE_MAP[role as UrlRole];

  if (!dbRole) return { title: "صفحه یافت نشد" };

  try {
    const response = await getCreatorBySlugApi({ slug, page: 1 });
    const creator = response.data?.creator;

    if (!creator) return { title: "پروفایل یافت نشد" };

    const roleLabel =
      creator.role === "author" ? "نویسنده" : creator.role === "translator" ? "مترجم" : "ناشر";

    const title = `بیوگرافی و آثار ${creator.fullName} (${roleLabel})`;
    const description = creator.bio
      ? creator.bio.slice(0, 160)
      : `مشاهده کتاب‌ها، آثار، بیوگرافی و اطلاعات مربوط به ${creator.fullName} در فروشگاه کتاب بوک‌لند.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "profile",
        images: creator.imageUrl ? [{ url: creator.imageUrl }] : [],
      },
    };
  } catch {
    return { title: "پروفایل یافت نشد" };
  }
}

export default async function CreatorPage({ params, searchParams }: CreatorPageProps) {
  const { role, slug } = await params;
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams.page) || 1;

  const dbRole = ROLE_MAP[role as UrlRole];
  if (!dbRole) notFound();

  let creatorData;
  try {
    const response = await getCreatorBySlugApi({ slug, page: currentPage });
    creatorData = response.data;

    if (!creatorData || !creatorData.creator) notFound();
  } catch (error) {
    notFound();
  }

  const { creator, books } = creatorData;
  const associatedBooks = books?.data || [];
  const totalPages = books?.totalPages || 1;

  const RoleIcon =
    creator.role === "author" ? User : creator.role === "translator" ? Languages : Building2;

  const roleLabel =
    creator.role === "author"
      ? "نویسنده برجسته"
      : creator.role === "translator"
        ? "مترجم رسمی"
        : "ناشر کتاب";

  return (
    <main className="container mx-auto p-4 sm:p-6 space-y-12 max-w-6xl" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <section className="md:col-span-4 flex flex-col items-center justify-center bg-card border border-border/40 p-6 rounded-2xl shadow-sm md:sticky top-24">
          <div className="relative w-full aspect-square max-w-70 rounded-full border-2 border-primary/20 shadow-md overflow-hidden bg-background group">
            {creator.imageUrl ? (
              <Image
                src={creator.imageUrl}
                alt={`پروفایل ${creator.fullName}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground/40 gap-2">
                <User className="h-16 w-16 stroke-1" />
                <span className="text-xs">بدون تصویر پروفایل</span>
              </div>
            )}
          </div>
        </section>

        <div className="md:col-span-8 space-y-6">
          <article className="space-y-4 text-right">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-4">
              <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
                {creator.fullName}
              </h1>
              <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-xl border border-primary/20 text-xs font-bold">
                <RoleIcon className="h-4 w-4" />
                <span>{roleLabel}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-muted/40 p-4 rounded-xl border border-border/30 text-xs text-muted-foreground font-medium">
              <div className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-primary" />
                <span>
                  تعداد آثار موجود:{" "}
                  <strong className="font-mono text-foreground text-sm">
                    {books?.totalItems || 0}
                  </strong>{" "}
                  کتاب
                </span>
              </div>
              <div className="h-4 w-px bg-border/60" />
              <div className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-primary" />
                <span>اصالت ادبیات اختصاصی</span>
              </div>
            </div>
          </article>

          <section className="space-y-3 bg-card/40 border border-border/30 p-5 rounded-2xl">
            <h2 className="text-sm font-bold text-foreground border-r-4 border-secondary pr-2">
              درباره زندگی و اندیشه {creator.fullName}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
              {creator.bio || "توضیحات و بیوگرافی برای این شخص ثبت نشده است."}
            </p>
          </section>
        </div>
      </div>

      <section className="pt-8 border-t border-border/40 space-y-6">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-secondary" />
          <h3 className="text-base font-black text-foreground">کتاب‌ها و آثار منتشر شده</h3>
        </div>

        {associatedBooks.length === 0 ? (
          <div className="border border-dashed border-border p-12 text-center rounded-2xl bg-muted/10">
            <Inbox className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground">هنوز هیچ کتابی ثبت نشده است.</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {associatedBooks.map((book: any) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} />
          </div>
        )}
      </section>
    </main>
  );
}
