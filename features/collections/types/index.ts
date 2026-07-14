import { Book } from "@/features/book";

export interface Collection {
  _id: number;
  title: string;
  slug: string;
  type: "books" | "discount" | "banner";
  books: Book[];
  isActive: boolean;
  order: number;
}

export interface CollectionsResponse {
  discounted: Collection[];
  categories: Collection[];
  publishers: Collection[];
  collections: Collection[];
}
