import { Router } from 'express'
import type { FavoriteStore } from '../../stores/favoriteStore.js'
import {
  createAddFavoriteTask,
  createGetFavoritesTask,
  createRemoveFavoriteTask,
} from '../../tasks/favorites/index.js'

export function createFavoritesRouter(store: FavoriteStore): Router {
  const router = Router()
  const getFavorites = createGetFavoritesTask(store)
  const addFavorite = createAddFavoriteTask(store)
  const removeFavorite = createRemoveFavoriteTask(store)

  router.get('/', (_request, response) => {
    response.json(getFavorites())
  })
  router.post('/', (request, response, next) => {
    try {
      response.status(201).json(addFavorite(request.body))
    } catch (error) {
      next(error)
    }
  })
  router.delete('/:id', (request, response, next) => {
    try {
      response.json(removeFavorite(request.params.id))
    } catch (error) {
      next(error)
    }
  })

  return router
}
