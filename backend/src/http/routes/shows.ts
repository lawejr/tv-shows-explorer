import { Router } from 'express'
import type { SearchShowsTask } from '../../tasks/searchShows/index.js'
import { parseSearchShowsInput } from '../../tasks/searchShows/input.js'

export function createShowsRouter(task: SearchShowsTask, defaultPageSize: number): Router {
  const router = Router()

  router.get('/', async (request, response, next) => {
    try {
      const input = parseSearchShowsInput(request.query, defaultPageSize)
      const result = await task(input)
      response.json(result)
    } catch (error) {
      next(error)
    }
  })

  return router
}
