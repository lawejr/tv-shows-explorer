import { requestApi, requestJson } from "@/api/client";

export type SessionUser = { email: string };

function parseUser(value: unknown): SessionUser {
  if (
    typeof value !== "object" ||
    value === null ||
    !("user" in value) ||
    typeof value.user !== "object" ||
    value.user === null ||
    !("email" in value.user) ||
    typeof value.user.email !== "string" ||
    value.user.email.length === 0
  ) {
    throw new Error("Backend вернул некорректного пользователя.");
  }

  return { email: value.user.email };
}

function parseLogin(value: unknown) {
  if (
    typeof value !== "object" ||
    value === null ||
    !("token" in value) ||
    typeof value.token !== "string" ||
    value.token.length === 0
  ) {
    throw new Error("Backend вернул некорректный токен.");
  }

  return { token: value.token, user: parseUser(value) };
}

export function createSession(email: string) {
  return requestJson("/auth/login", parseLogin, { method: "POST", body: { email } });
}

export function fetchSessionUser(signal: AbortSignal) {
  return requestJson("/auth/me", parseUser, { auth: "required", signal });
}

export async function revokeSession() {
  await requestApi("/auth/logout", { method: "POST", auth: "required" });
}
