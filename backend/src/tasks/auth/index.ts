import { randomBytes } from 'node:crypto'
import { z } from 'zod'
import { AppError } from '../../errors/AppError.js'
import type { SessionStore } from '../../stores/sessionStore.js'

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email()).transform(email => email.toLowerCase()),
})

export function createAuthTasks(store: SessionStore) {
  function requireSession(token: string | undefined) {
    const email = token === undefined ? undefined : store.getEmail(token)
    if (token === undefined || email === undefined) {
      throw new AppError(401, 'UNAUTHORIZED', 'Требуется вход.')
    }

    return { token, email }
  }

  return {
    login(input: unknown) {
      const parsed = loginSchema.safeParse(input)
      if (!parsed.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Введите корректный email.')
      }

      const { email } = parsed.data
      const token = randomBytes(32).toString('base64url')
      store.save(token, email)
      return { token, user: { email } }
    },
    getCurrentUser(token: string | undefined) {
      const { email } = requireSession(token)
      return { email }
    },
    logout(token: string | undefined) {
      const session = requireSession(token)
      store.remove(session.token)
    },
  }
}
