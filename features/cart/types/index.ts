import { Book } from "@/features/book";


export interface CartItem {
  _id: string;
  book: Book;
  quantity: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}
