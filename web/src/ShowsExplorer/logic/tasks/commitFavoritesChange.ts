import type { QueryClient } from "@tanstack/query-core";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import type { ConfirmedSession } from "@/models/session";
import type { Show } from "@/models/show";
import { getSessionState } from "@/stores/session";
import { clearUnauthorizedSession } from "@/tasks/changeSession";

export async function commitFavoritesChange(
  execute: () => Promise<Show>,
  client: QueryClient,
  session: ConfirmedSession,
): Promise<Show> {
  const query = { queryKey: favoritesQueryKey(session.user.email), exact: true } as const;
  const isActive = () => {
    const current = getSessionState();
    return current?.id === session.id && !current.ending;
  };

  if (!isActive()) {
    throw new Error("Сессия изменена.");
  }

  await client.cancelQueries(query);
  if (!isActive()) {
    throw new Error("Сессия изменена.");
  }

  try {
    const result = await execute();
    if (isActive()) {
      await client.cancelQueries(query);
      if (isActive()) {
        await client.invalidateQueries(query);
      }
    }
    return result;
  } catch (error) {
    clearUnauthorizedSession(client, session.id, error);
    if (isActive()) {
      await client.invalidateQueries(query).catch(() => undefined);
    }
    throw error;
  }
}
