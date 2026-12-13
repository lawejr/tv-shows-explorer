import { useIsMutating } from "@tanstack/react-query";
import { favoritesQueryKey } from "@/core/query/keys/favorites";

export function useFavoritesPending() {
  return useIsMutating({ mutationKey: favoritesQueryKey }) > 0;
}
