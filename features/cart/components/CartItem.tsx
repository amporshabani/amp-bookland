import { Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { type CartItem } from "../types";

interface CartItemProps {
  item: CartItem;
  onAdd: (bookId: string) => void;
  onRemove: (bookId: string) => void;
}

export function CartItem({ item, onAdd, onRemove }: CartItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 bg-card border border-border/40 p-4 rounded-2xl shadow-xs">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-foreground">{item.book.title}</h3>
        <p className="text-xs text-muted-foreground">
          قیمت واحد: <span className="font-mono">{item.book.price.toLocaleString()}</span> تومان
        </p>
        <p className="text-xs text-primary font-medium">
          مجموع:{" "}
          <span className="font-mono">{(item.book.price * item.quantity).toLocaleString()}</span>{" "}
          تومان
        </p>
      </div>

      <div className="flex items-center gap-2 bg-muted/60 p-1 rounded-xl border border-border/30">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-card"
          onClick={() => onAdd(item.book._id)}
        >
          <Plus  />
        </Button>

        <span className="font-mono text-xs font-bold px-1.5 min-w-5 text-center">
          {item.quantity}
        </span>

        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10"
          onClick={() => onRemove(item.book._id)}
        >
          {item.quantity === 1 ? (
            <Trash2  />
          ) : (
            <Minus  />
          )}
        </Button>
      </div>
    </div>
  );
}
