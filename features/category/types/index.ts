export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryParams {
  q?: string;
  page?: number;
  limit?: number;
  parentId?: string | null;
  all?: boolean;
}

export interface CategoryTree extends Omit<Category, "parentId"> {
  children: CategoryTree[];
}
