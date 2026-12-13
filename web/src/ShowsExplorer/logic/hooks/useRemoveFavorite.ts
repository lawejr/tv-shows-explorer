import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Show } from "@/models/show";
import { removeFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useRemoveFavorite(onSuccess: (show: Show) => void, onError: () => void) {
  const client = useQueryClient();
  return useMutation({
    ...removeFavoriteOptions(client),
    onSuccess: (_data, show) => onSuccess(show),
    onError,
  });
}
