import type { QueryClient } from "@tanstack/query-core";
import { addFavorite as postFavorite } from "@/api/favorites";
import type { Show } from "@/models/show";
import type { SessionState } from "../../../logic";
import { commitFavoritesChange } from "./commitFavoritesChange";

export function addFavorite(show: Show, client: QueryClient, session: SessionState): Promise<Show> {
  return commitFavoritesChange(() => postFavorite(show), client, session);
}
