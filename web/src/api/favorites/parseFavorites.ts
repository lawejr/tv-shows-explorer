import { isShow } from "@/models/show";
import type { FavoritesResult } from "./types";

export function parseFavorites(value: unknown): FavoritesResult {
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
