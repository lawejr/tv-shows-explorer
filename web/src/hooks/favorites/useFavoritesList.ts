import { useQuery } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { favoritesQueryOptions } from "@/queries/favorites/favoritesQueryOptions";

const selectItems = (data: FavoritesResult) => data.items;
export function useFavoritesList() {
  return useQuery({ ...favoritesQueryOptions(), select: selectItems });
}
