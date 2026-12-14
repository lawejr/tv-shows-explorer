const storageKey = "tv-shows-explorer.session";

export type SessionState = { id: number; ending: boolean };

let nextId = 0;
let token = sessionStorage.getItem(storageKey) || null;
let current: SessionState | null = token ? allocateSession() : null;
const listeners = new Set<() => void>();

export function getSessionState() {
  return current;
}

export function getSessionToken() {
  return token;
}

export function subscribeToSession(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function allocateSession(): SessionState {
  return { id: nextId++, ending: false };
}

function publish(session: SessionState | null) {
  current = session;
  listeners.forEach((listener) => listener());
}

export function saveSession(session: SessionState, nextToken: string) {
  sessionStorage.setItem(storageKey, nextToken);
  token = nextToken;
  publish(session);
}

export function removeSession() {
  sessionStorage.removeItem(storageKey);
  token = null;
  publish(null);
}

export function setSessionEnding(id: number, ending: boolean) {
  if (current?.id === id && current.ending !== ending) {
    publish({ ...current, ending });
  }
}
