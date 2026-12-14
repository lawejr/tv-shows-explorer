import type { QueryClient } from "@tanstack/query-core";
import { fetchSessionUser } from "@/api/auth";
import { getSessionState } from "@/stores/session";
import type { SessionState } from "@/stores/session";
import { clearUnauthorizedSession } from "./changeSession";

export async function restoreSession(client: QueryClient, session: SessionState, signal: AbortSignal) {
  if (getSessionState()?.id !== session.id) {
    throw new Error("Сессия изменена.");
  }

  try {
    return await fetchSessionUser(signal);
  } catch (error) {
    clearUnauthorizedSession(client, session.id, error);
    throw error;
  }
}
