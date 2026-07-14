import { Book } from "@/features/book";
import { PaginatedResponse } from "@/shared/types";

export type CreatorRole = "author" | "translator" | "publisher";

export interface Creator {
  _id: string;
  fullName: string;
  slug: string;
  imageUrl?: string;
  bio?: string;
  role: CreatorRole;
}

export interface CreatorsQueryParams {
  role: "author" | "translator" | "publisher";
  page?: number;
  q?: string;
}

export interface CreatorResponse {
  success: boolean;
  data: {
    creator: Creator;
    books: {
      data: Book[];
      currentPage: number;
      totalPages: number;
      totalItems: number;
    };
  };
}

export interface CreatorParams {
  slug: string;
  page?: number;
}

export const ROLE_MAP = {
  authors: "author",
  translators: "translator",
  publishers: "publisher",
} as const;

export type UrlRole = keyof typeof ROLE_MAP;
