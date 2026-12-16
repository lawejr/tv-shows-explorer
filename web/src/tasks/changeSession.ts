import type { QueryClient } from "@tanstack/query-core";
import type { SessionUser } from "@/api/auth";
import { HttpError } from "@/api/client";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import { sessionUserKey } from "@/core/query/keys/sessionUser";
import { allocateSession, getSessionState, removeSession, saveSession } from "@/stores/session";

export function getConfirmedSessionUser(client: QueryClient, id: number) {
  return client.getQueryData<SessionUser>(sessionUserKey(id));
}

function clearPrivateQueries(client: QueryClient, previousId: number) {
  const user = getConfirmedSessionUser(client, previousId);
  client.removeQueries({ queryKey: sessionUserKey(previousId), exact: true });
  if (user) {
    client.removeQueries({ queryKey: favoritesQueryKey(user.email), exact: true });
  }
}

export function acceptSession(client: QueryClient, token: string, user: SessionUser) {
  const previous = getSessionState();
  const session = allocateSession();
  if (previous) {
    clearPrivateQueries(client, previous.id);
  }
  client.setQueryData(sessionUserKey(session.id), user);
  saveSession(session, token);
}

export function clearSession(client: QueryClient, id: number) {
  if (getSessionState()?.id === id) {
    removeSession();
    clearPrivateQueries(client, id);
  }
}

export function clearUnauthorizedSession(client: QueryClient, id: number, error: unknown) {
  if (error instanceof HttpError && error.status === 401) {
    clearSession(client, id);
  }
}
