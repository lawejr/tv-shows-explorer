import { Router } from 'express'
import type { createFeatureFlagTasks } from '../../tasks/featureFlags/index.js'

export function createFeatureFlagsRouter(tasks: ReturnType<typeof createFeatureFlagTasks>) {
  const router = Router()
  router.get('/', (_request, response) => {
    response.json(tasks.getFlags())
  })
  // Express also routes HEAD to GET unless an explicit HEAD handler exists.
  router.head('/:name', (_request, response) => {
    response.sendStatus(405)
  })
  router.get('/:name', (request, response) => {
    response.json(tasks.setFlagFromQuery(request.params, request.query))
  })
  router.post('/:name', (request, response) => {
    response.json(tasks.setFlagFromBody(request.params, request.body))
  })
  return router
}
