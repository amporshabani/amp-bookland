import { getCategoriesApi } from "@/features/category";
import { getCreatorsApi } from "@/features/creator";

export interface FilterConfigItem {
  id: string;
  title: string;
  queryKey: string;
  queryFn: (search: string) => Promise<any>;
  labelKey: string;
  searchPlaceholder: string;
}

export const FILTER_CONFIGS: FilterConfigItem[] = [
  {
    id: "category",
    title: "دسته‌بندی‌ها",
    queryKey: "filter-categories",
    queryFn: (search: string) => getCategoriesApi({ q: search }),
    labelKey: "name",
    searchPlaceholder: "جستجوی دسته‌بندی...",
  },
  {
    id: "author",
    title: "نویسنده",
    queryKey: "filter-authors",
    queryFn: (search: string) => getCreatorsApi({ role: "author", q: search }),
    labelKey: "fullName",
    searchPlaceholder: "جستجوی نویسنده...",
  },
  {
    id: "translator",
    title: "مترجم",
    queryKey: "filter-translators",
    queryFn: (search: string) => getCreatorsApi({ role: "translator", q: search }),
    labelKey: "fullName",
    searchPlaceholder: "جستجوی مترجم...",
  },
  {
    id: "publisher",
    title: "ناشر",
    queryKey: "filter-publishers",
    queryFn: (search: string) => getCreatorsApi({ role: "publisher", q: search }),
    labelKey: "fullName",
    searchPlaceholder: "جستجوی ناشر...",
  },
];