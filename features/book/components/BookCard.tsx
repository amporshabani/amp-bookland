"use client";

import { BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Book } from "@/features/book/types";
import { AddToCartButton } from "@/features/cart";
import { WishlistButton } from "@/features/wishlist";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const hasDiscount = !!book.discountPrice;

  const discountPercent = hasDiscount
    ? Math.round(((book.price - book.discountPrice!) / book.price) * 100)
    : 0;

  return (
    <div className="bg-card border border-border/40 hover:border-border/80 p-2 sm:p-3 rounded-2xl flex flex-col h-full shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden group">
      
      <div className="relative aspect-[3/4] w-full bg-muted/30 rounded-xl border border-border/10 shadow-inner overflow-hidden group-hover:brightness-95 transition-all shrink-0">
        <Link href={`/books/${book.slug}`} className="absolute inset-0 block">
          {book.imageUrl ? (
            <Image
              src={book.imageUrl}
              alt={book.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover rounded-xl transition-transform duration-500 group-hover:scale-102"
              priority={false}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground/30 gap-1">
              <BookOpen className="h-8 w-8 stroke-[1.5]" />
              <span className="text-[10px] font-medium">بدون تصویر</span>
            </div>
          )}
        </Link>

        
        <div className="absolute top-1.5 left-1.5 z-10">
          <WishlistButton book={book} />
        </div>

        
        {hasDiscount && (
          <div className="absolute top-1.5 right-1.5 bg-secondary text-secondary-foreground text-[9px] sm:text-[10px] font-bold font-mono px-1.5 sm:px-2 py-0.5 rounded-lg shadow-xs z-10">
            {discountPercent}% OFF
          </div>
        )}
      </div>

      
      <Link
        href={`/books/${book.slug}`}
        className="block grow mt-3 space-y-1 px-1 flex flex-col justify-between"
      >
        <div className="flex flex-col text-right space-y-1">
          <h4 className="text-xs sm:text-sm font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {book.title}
          </h4>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground line-clamp-1">
            {book.author?.fullName || "نویسنده ناشناس"}
          </p>
        </div>
      </Link>

      
      <div className="pt-2 mt-2 border-t border-border/40 space-y-2.5" dir="rtl">
        
        <div className="flex items-center justify-start min-h-[36px] px-1">
          {hasDiscount ? (
            <div className="flex flex-col items-start">
              <span className="text-[9px] sm:text-[11px] text-muted-foreground line-through decoration-muted-foreground/40 font-mono leading-none mb-0.5">
                {book.price.toLocaleString()}
              </span>
              <span className="text-xs sm:text-sm font-black text-foreground font-mono leading-none">
                {book.discountPrice?.toLocaleString()}
                <span className="text-[9px] sm:text-[10px] font-normal text-muted-foreground font-sans">
                  تومان
                </span>
              </span>
            </div>
          ) : (
            <span className="text-xs sm:text-sm font-black text-foreground font-mono">
              {book.price.toLocaleString()}
              <span className="text-[9px] sm:text-[10px] font-normal text-muted-foreground font-sans">
                تومان
              </span>
            </span>
          )}
        </div>

        
        <div onClick={(e) => e.preventDefault()} className="w-full">
          <AddToCartButton bookId={book._id} stock={book.stock ?? 1} />
        </div>
      </div>
    </div>
  );
}
