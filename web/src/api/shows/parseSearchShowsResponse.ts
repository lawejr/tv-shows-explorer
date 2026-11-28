import type { BackendShow, SearchMeta } from './types'

function isBackendShow(value: unknown): value is BackendShow {
  if (value === null || typeof value !== 'object') return false

  const show = value as Record<string, unknown>

  return typeof show.id === 'number'
    && typeof show.title === 'string'
    && (typeof show.premiered === 'string' || show.premiered === null)
    && Array.isArray(show.genres)
    && show.genres.every(genre => typeof genre === 'string')
    && (typeof show.rating === 'number' || show.rating === null)
    && (typeof show.summary === 'string' || show.summary === null)
    && (typeof show.poster === 'string' || show.poster === null)
}

export function parseSearchShowsResponse(value: unknown): {
  items: BackendShow[]
  genres: string[]
  meta: SearchMeta
} {
  if (value === null || typeof value !== 'object') throw new Error('Backend вернул некорректный ответ.')

  const response = value as Record<string, unknown>
  const meta = response.meta
  if (meta === null || typeof meta !== 'object') throw new Error('Backend вернул некорректный ответ.')

  const responseMeta = meta as Record<string, unknown>
  if (!Array.isArray(response.items) || !response.items.every(isBackendShow)
    || !Array.isArray(response.genres) || !response.genres.every(genre => typeof genre === 'string')
    || typeof responseMeta.page !== 'number' || typeof responseMeta.pageSize !== 'number'
    || typeof responseMeta.total !== 'number' || typeof responseMeta.totalPages !== 'number'
    || (typeof responseMeta.nextPage !== 'number' && responseMeta.nextPage !== null)) {
    throw new Error('Backend вернул некорректный ответ.')
  }

  return {
    items: response.items,
    genres: response.genres,
    meta: {
      page: responseMeta.page,
      pageSize: responseMeta.pageSize,
      total: responseMeta.total,
      totalPages: responseMeta.totalPages,
      nextPage: responseMeta.nextPage,
    },
  }
}
