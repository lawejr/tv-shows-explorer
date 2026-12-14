import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Show } from "@/models/show";
import { getSessionState, useSession } from "../../../logic";
import { addFavoriteOptions } from "../queries/favoriteMutationOptions";

export function useAddFavorite(onSuccess: () => void, onError: () => void) {
  const client = useQueryClient();
  const { session } = useSession();
  const { mutate } = useMutation({
    ...addFavoriteOptions(client),
    onSuccess: (_show, variables) => {
      if (getSessionState()?.id === variables.session.id) {
        onSuccess();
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
