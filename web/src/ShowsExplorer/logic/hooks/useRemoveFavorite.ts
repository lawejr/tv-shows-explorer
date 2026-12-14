import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Show } from "@/models/show";
import { getSessionState, useSession } from "../../../logic";
import { removeFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useRemoveFavorite(onSuccess: (show: Show) => void, onError: () => void) {
  const client = useQueryClient();
  const { session } = useSession();
  const { mutate } = useMutation({
    ...removeFavoriteOptions(client),
    onSuccess: (removedShow, variables) => {
      if (getSessionState()?.id === variables.session.id) {
        onSuccess(removedShow);
      }
    },
    onError: (_error, variables) => {
      if (getSessionState()?.id === variables.session.id) {
        onError();
      }
    },
  });
  return (show: Show) => {
    if (session && !session.ending) {
      mutate({ show, session });
    }
  };
}
