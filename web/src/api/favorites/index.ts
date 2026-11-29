import { queryOptions } from "@tanstack/react-query";
import { requestJson } from "@/api/client";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { isShow, type Show } from "@/models/show";

export interface FavoritesResult {
  items: Show[];
  total: number;
}

function parseFavorites(value: unknown): FavoritesResult {
  if (value === null || typeof value !== "object") {
    throw new Error("Backend вернул некорректный ответ.");
  }

  const response = value as Record<string, unknown>;
  if (
    !Array.isArray(response.items) ||
    !response.items.every(isShow) ||
    typeof response.total !== "number" ||
    !Number.isSafeInteger(response.total) ||
    response.total < 0
  ) {
    throw new Error("Backend вернул некорректный ответ.");
  }

  return {
    items: response.items,
    total: response.total,
  };
}

export function fetchFavorites(signal: AbortSignal): Promise<FavoritesResult> {
  return requestJson("/favorites", parseFavorites, { signal });
}

export function addFavorite(show: Show): Promise<FavoritesResult> {
  return requestJson("/favorites", parseFavorites, { method: "POST", body: show });
}

export function removeFavorite(id: number): Promise<FavoritesResult> {
  return requestJson(`/favorites/${id}`, parseFavorites, { method: "DELETE" });
}

export const favoritesQueryKey = ["favorites"] as const;

export const favoritesQueryOptions = () =>
  queryOptions({
    queryKey: favoritesQueryKey,
    queryFn: ({ signal }) => fetchFavorites(signal),
    ...defaultQueryOptions,
  });
