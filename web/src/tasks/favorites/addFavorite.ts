import type { QueryClient } from "@tanstack/query-core";
import { addFavorite as postFavorite } from "@/api/favorites";
import type { FavoritesResult } from "@/api/favorites/types";
import type { Show } from "@/models/show";
import { commitFavoritesChange } from "./commitFavoritesChange";

export function addFavorite(show: Show, client: QueryClient): Promise<FavoritesResult> {
  return commitFavoritesChange(() => postFavorite(show), client);
}
