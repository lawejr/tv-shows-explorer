import { Router } from 'express'
import type { createAuthTasks } from '../../tasks/auth/index.js'
import { readBearerToken } from '../readBearerToken.js'

export function createAuthRouter(tasks: ReturnType<typeof createAuthTasks>): Router {
  const router = Router()

  router.post('/login', (request, response) => {
    response.json(tasks.login(request.body))
  })
  router.get('/me', (request, response) => {
    response.json({ user: tasks.getCurrentUser(readBearerToken(request)) })
  })
  router.post('/logout', (request, response) => {
    tasks.logout(readBearerToken(request))
    response.status(204).end()
  })

  return router
}
