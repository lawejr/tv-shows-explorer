import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SessionUser } from "@/api/auth";
import type { SessionState } from "@/stores/session";
import { useSessionState } from "@/stores/session";
import { sessionUserKey } from "../sessionUserKey";
import { restoreSession } from "../tasks/restoreSession";

export type ConfirmedSession = SessionState & { user: SessionUser };

export function useSession() {
  const client = useQueryClient();
  const credentials = useSessionState();
  const query = useQuery({
    queryKey: sessionUserKey(credentials?.id ?? null),
    queryFn: credentials ? ({ signal }) => restoreSession(client, credentials, signal) : skipToken,
  });
  const user = credentials ? query.data : undefined;
  const session: ConfirmedSession | null = credentials && user ? { ...credentials, user } : null;

  return {
    session,
    verificationPending: credentials !== null && user === undefined && query.isFetching,
    verificationFailed: credentials !== null && query.isError && !query.isFetching && !credentials.ending,
    retryVerification: query.refetch,
  };
}
