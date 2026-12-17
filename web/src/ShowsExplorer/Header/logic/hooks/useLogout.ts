import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../tasks/logout";

export function useLogout(sessionId: number | null) {
  const client = useQueryClient();
  return useMutation({
    mutationKey: ["logout", sessionId],
    mutationFn: (id: number) => logout(client, id),
  });
}
