import { removeFavorite as deleteFavorite } from "@/api/favorites";
import type { Show } from "@/models/show";
import type { FavoritesResult } from "@/api/favorites/types";
export function removeFavorite(show: Show): Promise<FavoritesResult> {
  return deleteFavorite(show.id);
}
