import { requestJson } from "@/api/client";
import { isShow } from "@/models/show";
import type { Show } from "@/models/show";
import { parseFavorites } from "./parseFavorites";
import type { FavoritesResult } from "./types";

function parseShow(value: unknown): Show {
  if (!isShow(value)) {
    throw new Error("Backend вернул некорректный сериал.");
  }

  return value;
}

export function fetchFavorites(signal: AbortSignal): Promise<FavoritesResult> {
  return requestJson("/favorites", parseFavorites, { auth: "required", signal });
}

export function addFavorite(show: Show): Promise<Show> {
  return requestJson("/favorites", parseShow, { method: "POST", body: show, auth: "required" });
}

export function removeFavorite(id: number): Promise<Show> {
  return requestJson(`/favorites/${id}`, parseShow, { method: "DELETE", auth: "required" });
}
