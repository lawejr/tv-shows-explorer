import type { QueryClient } from "@tanstack/query-core";
import { fetchFavorites } from "@/api/favorites";
import { getSessionState } from "@/stores/session";
import type { SessionState } from "@/stores/session";
import { clearUnauthorizedSession } from "@/tasks/changeSession";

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
