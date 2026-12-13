import { useQuery } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { favoritesQueryOptions } from "../../../../logic";

const selectIds = (data: FavoritesResult) => new Set(data.items.map((show) => show.id));
export function useFavoriteIds() {
  return useQuery({ ...favoritesQueryOptions(), select: selectIds });
}
