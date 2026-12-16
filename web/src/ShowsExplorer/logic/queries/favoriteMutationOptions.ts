import type { QueryClient } from "@tanstack/query-core";
import { mutationOptions } from "@tanstack/react-query";
import { favoritesMutationKey } from "@/core/query/keys/favorites";
import type { ConfirmedSession } from "@/models/session";
import type { Show } from "@/models/show";
import { addFavorite } from "../tasks/addFavorite";
import { removeFavorite } from "../tasks/removeFavorite";

type FavoriteChange = { show: Show; session: ConfirmedSession };

function favoriteWriteOptions(session: ConfirmedSession | null) {
  return {
    scope: session ? { id: `favorites-write:${session.user.email}` } : undefined,
    retry: false,
  } as const;
}

export const addFavoriteOptions = (client: QueryClient, session: ConfirmedSession | null) =>
  mutationOptions({
    ...favoriteWriteOptions(session),
    mutationKey: [...favoritesMutationKey(session?.user.email ?? null, session?.id ?? null), "add"],
    mutationFn: ({ show, session }: FavoriteChange) => addFavorite(show, client, session),
  });
export const removeFavoriteOptions = (client: QueryClient, session: ConfirmedSession | null) =>
  mutationOptions({
    ...favoriteWriteOptions(session),
    mutationKey: [...favoritesMutationKey(session?.user.email ?? null, session?.id ?? null), "remove"],
    mutationFn: ({ show, session }: FavoriteChange) => removeFavorite(show, client, session),
  });
