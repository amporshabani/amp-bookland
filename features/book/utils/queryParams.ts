import { BookQueryParams } from "../types";

export function parseBookQueryParams(params: Record<string, string | undefined>): BookQueryParams {
  return {
    page: Number(params.page || 1),
    limit: Number(params.limit || 10),
    q: params.q || undefined,
    category: params.category || undefined,
    author: params.author || undefined,
    translator: params.translator || undefined,
    publisher: params.publisher || undefined,
    stock: params.stock ? Number(params.stock) : undefined,
    hasDiscount: params.hasDiscount === "true",
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
  };
}
