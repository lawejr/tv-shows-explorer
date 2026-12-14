import type { QueryClient } from "@tanstack/query-core";
import type { SessionUser } from "@/api/auth";
import { HttpError } from "@/api/client";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import { allocateSession, getSessionState, removeSession, saveSession } from "@/stores/session";
import { sessionUserKey } from "../sessionUserKey";

function clearPrivateQueries(client: QueryClient, previousId: number | undefined) {
  if (previousId !== undefined) {
    client.removeQueries({ queryKey: sessionUserKey(previousId), exact: true });
  }
  client.removeQueries({ queryKey: favoritesQueryKey });
}

export function acceptSession(client: QueryClient, token: string, user: SessionUser) {
  const previous = getSessionState();
  const session = allocateSession();
  clearPrivateQueries(client, previous?.id);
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
