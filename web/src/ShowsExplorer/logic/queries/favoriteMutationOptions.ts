import type { QueryClient } from "@tanstack/query-core";
import { mutationOptions } from "@tanstack/react-query";
import type { Show } from "@/models/show";
import type { SessionState } from "../../../logic";
import { addFavorite } from "../tasks/addFavorite";
import { removeFavorite } from "../tasks/removeFavorite";

type FavoriteChange = { show: Show; session: SessionState };

const scope = { id: "favorites-write" };
export const addFavoriteOptions = (client: QueryClient) =>
  mutationOptions({
    mutationKey: ["favorites", "add"],
    scope,
    retry: false,
    mutationFn: ({ show, session }: FavoriteChange) => addFavorite(show, client, session),
  });
export const removeFavoriteOptions = (client: QueryClient) =>
  mutationOptions({
    mutationKey: ["favorites", "remove"],
    scope,
    retry: false,
    mutationFn: ({ show, session }: FavoriteChange) => removeFavorite(show, client, session),
  });
