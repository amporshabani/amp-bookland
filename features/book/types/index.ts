import { Category } from "@/features/category";
import { Creator } from "@/features/creator";

export interface BookQueryParams {
  page?: number;
  q?: string;
  category?: string;
  author?: string;
  translator?: string;
  publisher?: string;
  tag?: string;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
  stock?: number;
  hasDiscount?: boolean;
  collection?: string;
}

export interface Book {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  imageUrl: string;
  author: Creator;
  publisher: Creator;
  translator?: Creator | null;
  categories: Category[];
  tags?: string[];
  publishedDate?: string | Date;
  pageCount?: number;
  language?: string;
  coverType?: "شومیز" | "گالینگور" | "جیبی" | "رقعی";
  ratingsAverage: number;
  ratingsQuantity: number;
  createdAt: string | Date;
  updatedAt: string | Date;
}
