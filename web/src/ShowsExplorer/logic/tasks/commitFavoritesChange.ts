import type { QueryClient } from "@tanstack/query-core";
import type { FavoritesResult } from "@/api/favorites/types";
import { favoritesQueryKey } from "@/core/query/keys/favorites";

export async function commitFavoritesChange(
  execute: () => Promise<FavoritesResult>,
  client: QueryClient,
): Promise<FavoritesResult> {
  await client.cancelQueries({ queryKey: favoritesQueryKey, exact: true });
  try {
    const result = await execute();
    await client.cancelQueries({ queryKey: favoritesQueryKey, exact: true });
    client.setQueryData(favoritesQueryKey, result);
    return result;
  } catch (error) {
    try {
      await client.invalidateQueries({ queryKey: favoritesQueryKey, exact: true });
    } catch {
      // Preserve the original mutation error.
    }
    throw error;
  }
}
