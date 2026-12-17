import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/hooks/useSession";
import type { Show } from "@/models/show";
import { getSessionState } from "@/stores/session";
import { addFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useAddFavorite(onSuccess: () => void, onError: () => void) {
  const client = useQueryClient();
  const { session } = useSession();
  const { mutate } = useMutation({
    ...addFavoriteOptions(client, session),
    onSuccess: (_show, variables) => {
      const current = getSessionState();
      if (current?.id === variables.session.id && !current.ending) {
        onSuccess();
      }
    },
    onError: (_error, variables) => {
      const current = getSessionState();
      if (current?.id === variables.session.id && !current.ending) {
        onError();
      }
    },
  });
  return (show: Show) => {
    const current = getSessionState();
    if (session && current?.id === session.id && !current.ending) {
      mutate({ show, session });
    }
  };
}
