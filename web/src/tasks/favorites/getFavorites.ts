import { fetchFavorites } from "@/api/favorites";
import type { FavoritesResult } from "@/api/favorites/types";

export function getFavorites(signal: AbortSignal): Promise<FavoritesResult> {
  return fetchFavorites(signal);
}
