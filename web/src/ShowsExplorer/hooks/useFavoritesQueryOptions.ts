import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/hooks/useSession";
import { favoritesQueryOptions } from "../queries/favoritesQueryOptions";

export function useFavoritesQueryOptions() {
  const client = useQueryClient();
  const { session } = useSession();
  return favoritesQueryOptions(client, session);
}
