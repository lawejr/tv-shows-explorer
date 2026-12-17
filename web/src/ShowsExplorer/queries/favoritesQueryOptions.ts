import type { QueryClient } from "@tanstack/query-core";
import { queryOptions, skipToken } from "@tanstack/react-query";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import type { ConfirmedSession } from "@/models/session";
import { getFavorites } from "../tasks/getFavorites";

export const favoritesQueryOptions = (client: QueryClient, session: ConfirmedSession | null) =>
  queryOptions({
    queryKey: favoritesQueryKey(session && !session.ending ? session.user.email : null),
    queryFn: session && !session.ending ? ({ signal }) => getFavorites(client, session, signal) : skipToken,
    ...defaultQueryOptions,
  });
