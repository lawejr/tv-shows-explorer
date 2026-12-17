import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../tasks/login";

export function useLogin() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (email: string) => login(client, email) });
}
