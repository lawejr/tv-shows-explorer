import { AppError } from '../../errors/AppError.js'
import { silentLogger, type Logger } from '../../logger/index.js'
import type { Show } from '../../models/show.js'
import { mapTvmazeShow } from './mapShow.js'
import { tvmazeSearchResponseSchema } from './schema.js'

export interface CachedSearch {
  shows: Show[]
  genres: string[]
}

export interface TvmazeClient {
  searchShows(query: string): Promise<CachedSearch>
}

export function createTvmazeClient(timeoutMs: number, logger: Logger = silentLogger): TvmazeClient {
  return {
    async searchShows(query) {
      const url = new URL('https://api.tvmaze.com/search/shows')
      url.searchParams.set('q', query)
      logger.info('Outgoing TVmaze request', {
        method: 'GET',
        url: url.toString(),
      })

      let response: Response
      try {
        response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) })
      } catch (error) {
        logger.error('Outgoing TVmaze request failed', {
          url: url.toString(),
          error,
        })
        if (error instanceof DOMException && error.name === 'TimeoutError') {
          throw new AppError(504, 'UPSTREAM_TIMEOUT', 'TVmaze не ответил вовремя.')
        }

        throw new AppError(502, 'UPSTREAM_ERROR', 'Не удалось получить данные TVmaze.')
      }

      logger.info('Incoming TVmaze response', {
        method: 'GET',
        url: url.toString(),
        status: response.status,
      })

      if (response.status === 429) {
        throw new AppError(503, 'UPSTREAM_RATE_LIMITED', 'TVmaze временно ограничил запросы.')
      }
      if (!response.ok) {
        throw new AppError(502, 'UPSTREAM_ERROR', 'TVmaze вернул ошибку.')
      }

      let payload: unknown
      try {
        payload = await response.json()
      } catch {
        throw new AppError(502, 'UPSTREAM_INVALID_RESPONSE', 'TVmaze вернул некорректный JSON.')
      }

      const parsed = tvmazeSearchResponseSchema.safeParse(payload)
      if (!parsed.success) {
        throw new AppError(502, 'UPSTREAM_INVALID_RESPONSE', 'TVmaze вернул данные неверного формата.')
      }

      const genres = new Set<string>()
      const shows = parsed.data.map(({ show }) => {
        const mappedShow = mapTvmazeShow(show)
        mappedShow.genres.forEach(genre => genres.add(genre))
        return mappedShow
      })

      return { shows, genres: [...genres] }
    },
  }
}
