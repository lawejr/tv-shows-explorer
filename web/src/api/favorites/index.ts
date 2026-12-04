import { requestJson } from "@/api/client";
import type { Show } from "@/models/show";
import { parseFavorites } from "./parseFavorites";
import type { FavoritesResult } from "./types";

export function fetchFavorites(signal: AbortSignal): Promise<FavoritesResult> {
  return requestJson("/favorites", parseFavorites, { signal });
}

export function addFavorite(show: Show): Promise<FavoritesResult> {
  return requestJson("/favorites", parseFavorites, { method: "POST", body: show });
}

export function removeFavorite(id: number): Promise<FavoritesResult> {
  return requestJson(`/favorites/${id}`, parseFavorites, { method: "DELETE" });
}
