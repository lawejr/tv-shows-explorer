import type { QueryClient } from "@tanstack/query-core";
import { addFavorite as postFavorite } from "@/api/favorites";
import type { Show } from "@/models/show";
import type { ConfirmedSession } from "../../../logic";
import { commitFavoritesChange } from "./commitFavoritesChange";

export function addFavorite(show: Show, client: QueryClient, session: ConfirmedSession): Promise<Show> {
  return commitFavoritesChange(() => postFavorite(show), client, session);
}
