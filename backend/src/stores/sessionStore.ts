export interface SessionStore {
  save(token: string, email: string): void
  getEmail(token: string): string | undefined
  remove(token: string): void
}

export function createSessionStore(): SessionStore {
  const sessions: Record<string, string | undefined> = Object.create(null)

  return {
    save(token, email) {
      sessions[token] = email
    },
    getEmail(token) {
      return sessions[token]
    },
    remove(token) {
      delete sessions[token]
    },
  }
}
