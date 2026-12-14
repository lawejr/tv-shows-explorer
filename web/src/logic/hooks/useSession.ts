import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { getSessionState, subscribeToSession } from "@/stores/session";
import { sessionUserKey } from "../sessionUserKey";
import { restoreSession } from "../tasks/restoreSession";

export function useSession() {
  const client = useQueryClient();
  const credentials = useSyncExternalStore(subscribeToSession, getSessionState);
  const query = useQuery({
    queryKey: sessionUserKey(credentials?.id ?? null),
    queryFn: credentials ? ({ signal }) => restoreSession(client, credentials, signal) : skipToken,
  });
  const user = credentials ? query.data : undefined;

  return {
    session: credentials && user ? { ...credentials, user } : null,
    verificationFailed: credentials !== null && query.isError && !query.isFetching && !credentials.ending,
    retryVerification: query.refetch,
  };
}
