import { Router } from 'express'
import type { FavoriteStore } from '../../stores/favoriteStore.js'
import type { createAuthTasks } from '../../tasks/auth/index.js'
import {
  createAddFavoriteTask,
  createGetFavoritesTask,
  createRemoveFavoriteTask,
} from '../../tasks/favorites/index.js'
import { readBearerToken } from '../readBearerToken.js'

export function createFavoritesRouter(
  store: FavoriteStore,
  getCurrentUser: ReturnType<typeof createAuthTasks>['getCurrentUser'],
): Router {
  const router = Router()
  const getFavorites = createGetFavoritesTask(store)
  const addFavorite = createAddFavoriteTask(store)
  const removeFavorite = createRemoveFavoriteTask(store)

  router.get('/', (request, response) => {
    const { email } = getCurrentUser(readBearerToken(request))
    response.json(getFavorites(email))
  })
  router.post('/', (request, response) => {
    const { email } = getCurrentUser(readBearerToken(request))
    response.status(201).json(addFavorite(email, request.body))
  })
  router.delete('/:id', (request, response) => {
    const { email } = getCurrentUser(readBearerToken(request))
    response.json(removeFavorite(email, request.params.id))
  })

  return router
}
