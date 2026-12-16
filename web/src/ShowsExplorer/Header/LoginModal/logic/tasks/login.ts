import type { QueryClient } from "@tanstack/query-core";
import { createSession } from "@/api/auth";
import { acceptSession } from "@/tasks/changeSession";

export async function login(client: QueryClient, email: string) {
  const { token, user } = await createSession(email);
  acceptSession(client, token, user);
}
