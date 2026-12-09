import type { QueryClient } from "@tanstack/query-core";
import { mutationOptions } from "@tanstack/react-query";
import type { Show } from "@/models/show";
import { addFavorite } from "@/tasks/favorites/addFavorite";
import { removeFavorite } from "@/tasks/favorites/removeFavorite";

const scope = { id: "favorites-write" };
export const addFavoriteOptions = (client: QueryClient) =>
  mutationOptions({
    mutationKey: ["favorites", "add"],
    scope,
    retry: false,
    mutationFn: (show: Show) => addFavorite(show, client),
  });
export const removeFavoriteOptions = (client: QueryClient) =>
  mutationOptions({
    mutationKey: ["favorites", "remove"],
    scope,
    retry: false,
    mutationFn: (show: Show) => removeFavorite(show, client),
  });
