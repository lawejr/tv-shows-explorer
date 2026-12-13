import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useAddFavorite(onSuccess: () => void, onError: () => void) {
  const client = useQueryClient();
  return useMutation({ ...addFavoriteOptions(client), onSuccess, onError });
}
