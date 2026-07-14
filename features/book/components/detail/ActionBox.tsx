import { CheckCircle2, AlertTriangle } from "lucide-react";

import { AddToCartButton } from "@/features/cart";
import { WishlistButton } from "@/features/wishlist";
import { Book } from "../../types";

interface ActionBoxProps {
  book: Book;
}

export function ActionBox({ book}: ActionBoxProps) {
  const hasDiscount = !!book.discountPrice && book.discountPrice > 0;

  return (
    <section className="bg-card border border-border/50 p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-6">
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs">
          {book.stock > 0 ? (
            <span className="text-emerald-600 dark:text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
              <CheckCircle2 className="icon_size" />
              موجود در انبار ({book.stock} عدد)
            </span>
          ) : (
            <span className="text-destructive bg-destructive/10 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
              <AlertTriangle className="icon_size" />
              ناموجود
            </span>
          )}
        </div>

        <div className="flex flex-col text-right">
          {hasDiscount ? (
            <div className="space-y-0.5">
              <span className="text-xs text-muted-foreground line-through font-mono opacity-80 block">
                {book.price.toLocaleString()} تومان
              </span>
              <span className="text-lg font-black text-foreground font-mono flex items-center gap-1">
                {book.discountPrice?.toLocaleString()}
                <span className="text-xs font-normal text-muted-foreground font-sans">تومان</span>
              </span>
            </div>
          ) : (
            <span className="text-lg font-black text-foreground font-mono flex items-center gap-1">
              {book.price.toLocaleString()}
              <span className="text-xs font-normal text-muted-foreground font-sans">تومان</span>
            </span>
          )}
        </div>
      </div>

      <div className="sm:min-w-50 flex items-center justify-center sm:justify-end gap-2">
        <AddToCartButton bookId={book._id} stock={book.stock} />
        <WishlistButton book={book} />
      </div>
    </section>
  );
}
