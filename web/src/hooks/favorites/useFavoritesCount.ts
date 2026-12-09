import { useQuery } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { favoritesQueryOptions } from "@/queries/favorites/favoritesQueryOptions";

const selectCount = (data: FavoritesResult) => data.total;
export function useFavoritesCount() {
  return useQuery({ ...favoritesQueryOptions(), select: selectCount });
}
