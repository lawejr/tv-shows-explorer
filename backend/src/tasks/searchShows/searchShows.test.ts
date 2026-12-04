import { describe, expect, it, vi } from 'vitest'
import type { CachedSearch, TvmazeClient } from '../../integrations/tvmaze/searchShows.js'
import { createCacheStore } from '../../stores/cacheStore.js'
import { createSearchShowsTask } from './index.js'

const cachedSearch: CachedSearch = {
  genres: ['Comedy', 'Drama'],
  shows: [
    { id: 1, title: 'A', premiered: null, genres: ['Comedy'], rating: null, summary: null, poster: null },
    { id: 2, title: 'B', premiered: null, genres: ['Drama'], rating: null, summary: null, poster: null },
    { id: 3, title: 'C', premiered: null, genres: ['Comedy'], rating: null, summary: null, poster: null },
  ],
}

describe('searchShows task', () => {
  it('кеширует полную выдачу независимо от жанра и страницы', async () => {
    const searchShows = vi.fn().mockResolvedValue(cachedSearch)
    const task = createSearchShowsTask(createCacheStore<CachedSearch>(300_000), { searchShows })

    const first = await task({ query: 'office', genre: 'Comedy', page: 1, pageSize: 1 })
    const second = await task({ query: 'office', genre: null, page: 2, pageSize: 1 })

    expect(searchShows).toHaveBeenCalledTimes(1)
    expect(first.items.map(show => show.id)).toEqual([1])
    expect(second.items.map(show => show.id)).toEqual([2])
    expect(second.meta).toEqual({ page: 2, pageSize: 1, total: 3, totalPages: 3, nextPage: 3 })
  })

  it('объединяет одновременные одинаковые запросы', async () => {
    let resolveSearch: (data: CachedSearch) => void = () => undefined
    const searchShows = vi.fn().mockReturnValue(new Promise<CachedSearch>(resolve => {
      resolveSearch = resolve
    }))
    const client: TvmazeClient = { searchShows }
    const task = createSearchShowsTask(createCacheStore<CachedSearch>(300_000), client)

    const first = task({ query: 'office', genre: null, page: 1, pageSize: 3 })
    const second = task({ query: 'office', genre: 'Comedy', page: 1, pageSize: 3 })
    resolveSearch(cachedSearch)

    await expect(Promise.all([first, second])).resolves.toHaveLength(2)
    expect(searchShows).toHaveBeenCalledTimes(1)
  })
})
