import type { QueryClient } from "@tanstack/query-core";
import { revokeSession } from "@/api/auth";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import {
  clearSession,
  clearUnauthorizedSession,
  getConfirmedSessionUser,
  getSessionState,
  setSessionEnding,
} from "../../../../logic";

export async function logout(client: QueryClient, id: number) {
  const session = getSessionState();
  if (session?.id !== id || session.ending) {
    return;
  }

  setSessionEnding(id, true);
  try {
    await revokeSession();
    clearSession(client, id);
  } catch (error) {
    clearUnauthorizedSession(client, id, error);
    if (getSessionState()?.id === id) {
      const user = getConfirmedSessionUser(client, id);
      if (user) {
        void client.invalidateQueries({
          queryKey: favoritesQueryKey(user.email),
          exact: true,
          refetchType: "none",
        });
      }
      setSessionEnding(id, false);
      throw error;
    }
  }
}
