import type { Show } from '../models/show.js'

type Favorites = Record<number, Show | undefined>

export interface FavoriteStore {
  getAll(userEmail: string): Show[]
  add(userEmail: string, show: Show): Show
  remove(userEmail: string, id: number): Show | null
}

export function createFavoriteStore(): FavoriteStore {
  const favoritesByUser: Record<string, Favorites | undefined> = Object.create(null)

  return {
    getAll(userEmail) {
      return Object.values(favoritesByUser[userEmail] ?? {}).filter(show => show !== undefined)
    },
    add(userEmail, show) {
      const favorites: Favorites = favoritesByUser[userEmail] ??= Object.create(null)
      favorites[show.id] = show
      return show
    },
    remove(userEmail, id) {
      const favorites = favoritesByUser[userEmail]
      if (favorites === undefined || favorites[id] === undefined) return null

      const show = favorites[id]
      delete favorites[id]
      return show
    },
  }
}
