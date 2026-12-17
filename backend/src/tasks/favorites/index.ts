import { z } from 'zod'
import { AppError } from '../../errors/AppError.js'
import { showSchema, type Show } from '../../models/show.js'
import type { FavoriteStore } from '../../stores/favoriteStore.js'

export const favoritesResponseSchema = z.object({
  items: z.array(showSchema),
  total: z.number().int().nonnegative(),
})

export type FavoritesResponse = z.infer<typeof favoritesResponseSchema>

function toResponse(items: Show[]): FavoritesResponse {
  return {
    items,
    total: items.length,
  }
}

export function createGetFavoritesTask(store: FavoriteStore): (userEmail: string) => FavoritesResponse {
  return userEmail => toResponse(store.getAll(userEmail))
}

export function createAddFavoriteTask(store: FavoriteStore): (userEmail: string, value: unknown) => Show {
  return (userEmail, value) => {
    const parsed = showSchema.safeParse(value)
    if (!parsed.success) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Некорректные данные сериала.')
    }

    return store.add(userEmail, parsed.data)
  }
}

export function createRemoveFavoriteTask(store: FavoriteStore): (userEmail: string, id: string) => Show {
  return (userEmail, value) => {
    const id = Number(value)
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Некорректный идентификатор сериала.')
    }

    const show = store.remove(userEmail, id)
    if (show === null) throw new AppError(404, 'FAVORITE_NOT_FOUND', 'Сериал не найден в избранном.')

    return show
  }
}
