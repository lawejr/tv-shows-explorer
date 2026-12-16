import { useQuery } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { useFavoritesQueryOptions } from "../../../hooks/useFavoritesQueryOptions";

const selectCount = (data: FavoritesResult) => data.total;
export function useFavoritesCount() {
  return useQuery({ ...useFavoritesQueryOptions(), select: selectCount });
}
