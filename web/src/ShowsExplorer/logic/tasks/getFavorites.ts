import type { QueryClient } from "@tanstack/query-core";
import { fetchFavorites } from "@/api/favorites";
import { clearUnauthorizedSession, getSessionState } from "../../../logic";
import type { SessionState } from "../../../logic";

export async function getFavorites(client: QueryClient, session: SessionState, signal: AbortSignal) {
  const current = getSessionState();
  if (current?.id !== session.id || current.ending) {
    throw new Error("Сессия изменена.");
  }

  try {
    return await fetchFavorites(signal);
  } catch (error) {
    clearUnauthorizedSession(client, session.id, error);
    throw error;
  }
}
