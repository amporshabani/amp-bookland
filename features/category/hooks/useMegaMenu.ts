import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getCategoriesApi } from "../api/api";
import { buildTree } from "@/shared/lib/tree";

export function useMegaMenu() {
  const query = useQuery({
    queryKey: ["categories", "megamenu"],
    queryFn: () => getCategoriesApi({ all: true }),
    staleTime: 1000 * 60 * 30,
  });

  const megaMenuData = useMemo(() => {
    if (!query.data?.data) return [];

    return buildTree(query.data.data, "children");
  }, [query.data?.data]);

  return {
    ...query,
    megaMenuData,
  };
}
