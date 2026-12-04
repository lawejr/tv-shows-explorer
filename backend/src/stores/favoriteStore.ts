import type { Show } from '../models/show.js'

export interface FavoriteStore {
  getAll(): Show[]
  add(show: Show): Show[]
  remove(id: number): Show[] | null
}

export function createFavoriteStore(): FavoriteStore {
  const favorite: Record<string, Show> = {}

  return {
    getAll() {
      return Object.values(favorite)
    },
    add(show) {
      favorite[show.id] = show
      return Object.values(favorite)
    },
    remove(id) {
      if (!Object.hasOwn(favorite, id)) return null

      delete favorite[id]
      return Object.values(favorite)
    },
  }
}
