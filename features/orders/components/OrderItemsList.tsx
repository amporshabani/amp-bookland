export function OrderItemsList({ items, formatPrice }: { items: any[]; formatPrice: any }) {
  return (
    <div className="divide-y rounded-xl border border-border/60 px-3 bg-card">
      {items.map((item) => (
        <div key={item._id} className="flex items-center justify-between py-2.5 gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            <img
              src={item.book.imageUrl}
              alt={item.book.title}
              className="h-10 w-7 object-cover rounded-md border"
            />
            <div className="space-y-0.5">
              <h4 className="font-bold text-foreground line-clamp-1">{item.book.title}</h4>
              <p className="text-muted-foreground text-[10px]">
                {item.quantity} عدد × {formatPrice(item.priceAtPurchase)}
              </p>
            </div>
          </div>
          <span className="font-bold text-foreground">
            {formatPrice(item.priceAtPurchase * item.quantity)}
          </span>
        </div>
      ))}
    </div>
  );
}