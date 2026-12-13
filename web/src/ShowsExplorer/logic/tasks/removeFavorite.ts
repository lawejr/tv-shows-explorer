import type { QueryClient } from "@tanstack/query-core";
import { removeFavorite as deleteFavorite } from "@/api/favorites";
import type { FavoritesResult } from "@/api/favorites/types";
import type { Show } from "@/models/show";
import { commitFavoritesChange } from "./commitFavoritesChange";

export function removeFavorite(show: Show, client: QueryClient): Promise<FavoritesResult> {
  return commitFavoritesChange(() => deleteFavorite(show.id), client);
}
