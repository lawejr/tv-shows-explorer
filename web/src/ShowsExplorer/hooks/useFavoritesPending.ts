import { useIsMutating } from "@tanstack/react-query";
import { favoritesMutationKey } from "@/core/query/keys/favorites";
import { useSession } from "@/hooks/useSession";

export function useFavoritesPending() {
  const { session } = useSession();
  const pending = useIsMutating({
    mutationKey: favoritesMutationKey(session?.user.email ?? null, session?.id ?? null),
  });
  return session !== null && pending > 0;
}
