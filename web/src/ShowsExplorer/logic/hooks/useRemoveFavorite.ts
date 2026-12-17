import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/hooks/useSession";
import type { Show } from "@/models/show";
import { getSessionState } from "@/stores/session";
import { removeFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useRemoveFavorite(onSuccess: (show: Show) => void, onError: () => void) {
  const client = useQueryClient();
  const { session } = useSession();
  const { mutate } = useMutation({
    ...removeFavoriteOptions(client, session),
    onSuccess: (removedShow, variables) => {
      const current = getSessionState();
      if (current?.id === variables.session.id && !current.ending) {
        onSuccess(removedShow);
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
