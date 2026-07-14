import {
  BookDescription,
  getBookBySlugApi,
  getBooksApi,
  BookActionBox,
  BookCover,
  BookInfo,
} from "@/features/book";
import { CommentContainer } from "@/features/comment";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const response = await getBookBySlugApi(slug);
    const book = response.data;
    if (!book) throw new Error();

    const authorName = book.author?.fullName;
    const title = authorName
      ? `خرید کتاب ${book.title} اثر ${authorName}`
      : `خرید کتاب ${book.title}`;

    const description = book.description
      ? book.description.slice(0, 160)
      : `خرید آنلاین کتاب ${book.title} با ضمانت اصالت، بهترین قیمت و ارسال سریع از فروشگاه کتاب بوک‌لند.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "book",
        images: book.imageUrl ? [{ url: book.imageUrl }] : [],
      },
    };
  } catch {
    return { title: "کتاب یافت نشد" };
  }
}

export async function generateStaticParams() {
  try {
    const response = await getBooksApi({ limit: 10 });
    return response.data || [];
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  let book;

  try {
    const response = await getBookBySlugApi(slug);
    book = response.data;
    if (!book) notFound();
  } catch {
    notFound();
  }

  return (
    <main className="container mx-auto p-4 sm:p-6 space-y-12 max-w-6xl" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <BookCover imageUrl={book.imageUrl} title={book.title} />

        <div className="md:col-span-8 space-y-6 w-full">
          <BookInfo book={book} />

          <BookActionBox book={book} />

          <BookDescription description={book.description} authorBio={book.author?.bio} />
        </div>
      </div>

      <section className="pt-6 border-t border-border/40">
        <CommentContainer bookId={book._id} />
      </section>
    </main>
  );
}
