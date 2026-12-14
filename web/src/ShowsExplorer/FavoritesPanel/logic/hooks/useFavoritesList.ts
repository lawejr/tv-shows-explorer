import { useQuery } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { useFavoritesQueryOptions } from "../../../logic";

const selectItems = (data: FavoritesResult) => data.items;
export function useFavoritesList() {
  return useQuery({ ...useFavoritesQueryOptions(), select: selectItems });
}
