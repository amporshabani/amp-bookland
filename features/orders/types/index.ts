export interface OrderItem {
  _id: string;
  bookId: {
    _id: string;
    title: string;
    imageUrl: string;
    slug: string;
  };
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  address: {
    _id: string;
    province: string;
    city: string;
    detail: string;
    postalCode: string;
  };
  status: "در حال پردازش" | "ارسال شده" | "تحویل شده";
  createdAt: string;
  updatedAt: string;
}