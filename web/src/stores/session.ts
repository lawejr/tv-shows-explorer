import { create } from "zustand";
import { safeSessionStorage } from "@/libs/browserStorage";

const storageKey = "tv-shows-explorer.session";

export type SessionState = { id: number; ending: boolean };

let nextId = 0;
const useSessionStore = create<{ current: SessionState | null; token: string | null }>(() => {
  const token = safeSessionStorage.getItem(storageKey) || null;
  return { current: token ? allocateSession() : null, token };
});

export function useSessionState() {
  return useSessionStore((state) => state.current);
}

export function getSessionState() {
  return useSessionStore.getState().current;
}

export function getSessionToken() {
  return useSessionStore.getState().token;
}

export function allocateSession(): SessionState {
  return { id: nextId++, ending: false };
}

export function saveSession(session: SessionState, nextToken: string) {
  safeSessionStorage.setItem(storageKey, nextToken);
  useSessionStore.setState({ current: session, token: nextToken });
}

export function removeSession() {
  safeSessionStorage.removeItem(storageKey);
  useSessionStore.setState({ current: null, token: null });
}

export function setSessionEnding(id: number, ending: boolean) {
  const current = getSessionState();
  if (current?.id === id && current.ending !== ending) {
    useSessionStore.setState({ current: { ...current, ending } });
  }
}
