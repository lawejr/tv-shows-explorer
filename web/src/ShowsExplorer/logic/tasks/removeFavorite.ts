import type { QueryClient } from "@tanstack/query-core";
import { removeFavorite as deleteFavorite } from "@/api/favorites";
import type { Show } from "@/models/show";
import type { ConfirmedSession } from "../../../logic";
import { commitFavoritesChange } from "./commitFavoritesChange";

export function removeFavorite(show: Show, client: QueryClient, session: ConfirmedSession): Promise<Show> {
  return commitFavoritesChange(() => deleteFavorite(show.id), client, session);
}
