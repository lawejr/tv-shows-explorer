import type { QueryClient } from "@tanstack/query-core";
import { queryOptions, skipToken } from "@tanstack/react-query";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import type { SessionState } from "../../../logic";
import { getFavorites } from "../tasks/getFavorites";

export const favoritesQueryOptions = (client: QueryClient, session: SessionState | null) =>
  queryOptions({
    queryKey: favoritesQueryKey,
    queryFn: session && !session.ending ? ({ signal }) => getFavorites(client, session, signal) : skipToken,
    ...defaultQueryOptions,
  });
