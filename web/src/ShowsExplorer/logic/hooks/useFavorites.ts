import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FavoritesResult } from "@/api/favorites/types";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import { favoritesQueryOptions } from "@/queries/favorites/favoritesQueryOptions";
import { addFavorite } from "@/tasks/favorites/addFavorite";
import { removeFavorite } from "@/tasks/favorites/removeFavorite";
import type { Show } from "@/models/show";
import type { ToastAction } from "./useToast";

const emptyFavorites: Show[] = [];

export function useFavorites(onSuccess: (message: string, action?: ToastAction) => void, onError: () => void) {
  const queryClient = useQueryClient();
  const query = useQuery(favoritesQueryOptions());
  const save = async (data: FavoritesResult, message: string, action?: ToastAction) => {
    await queryClient.cancelQueries({
      queryKey: favoritesQueryKey,
    });
    queryClient.setQueryData(favoritesQueryKey, data);
    onSuccess(message, action);
  };
  const add = useMutation({
    mutationFn: addFavorite,
    onSuccess: (data) => save(data, "Добавлено в избранное"),
    onError,
  });
  const { mutate: onRemoveFavorite } = useMutation({
    mutationFn: removeFavorite,
    onSuccess: (data, show) =>
      save(data, "Удалено из избранного", {
        label: "Вернуть",
        onClick: () => add.mutate(show),
      }),
    onError,
  });
  const items = query.data?.items ?? emptyFavorites;
  const ids = useMemo(() => new Set(items.map((show) => show.id)), [items]);

  return {
    items,
    count: query.data?.total ?? 0,
    favoriteIds: ids,
    onRemoveFavorite,
    onToggleFavorite: (show: Show) => {
      if (ids.has(show.id)) {
        onRemoveFavorite(show);
      } else {
        add.mutate(show);
      }
    },
  };
}
