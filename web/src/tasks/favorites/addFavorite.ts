import { addFavorite as postFavorite } from "@/api/favorites";
import type { Show } from "@/models/show";
import type { FavoritesResult } from "@/api/favorites/types";
export function addFavorite(show: Show): Promise<FavoritesResult> {
  return postFavorite(show);
}
