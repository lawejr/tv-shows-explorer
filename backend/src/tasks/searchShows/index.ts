import type { TvmazeClient, CachedSearch } from '../../integrations/tvmaze/searchShows.js'
import type { CacheStore } from '../../stores/cacheStore.js'
import { createSearchShowsResponse, type SearchShowsResponse } from './response.js'
import type { SearchShowsInput } from './input.js'

export interface SearchShowsTask {
  (input: SearchShowsInput): Promise<SearchShowsResponse>
}

export function createSearchShowsTask(
  cacheStore: CacheStore<CachedSearch>,
  tvmazeClient: TvmazeClient,
): SearchShowsTask {
  const inFlight: Record<string, Promise<CachedSearch> | undefined> = {}

  async function loadSearch(query: string): Promise<CachedSearch> {
    const key = `GET:/search/shows?q=${encodeURIComponent(query)}`
    const cached = cacheStore.get(key)
    if (cached !== undefined) return cached

    const pending = inFlight[key]
    if (pending !== undefined) return pending

    const request = tvmazeClient
      .searchShows(query)
      .then(data => {
        cacheStore.set(key, data)
        return data
      })
      .finally(() => {
        delete inFlight[key]
      })
    inFlight[key] = request

    return request
  }

  return async input => {
    const search = await loadSearch(input.query)
    const matchingShows = input.genre === null ? search.shows : filterByGenre(search.shows, input.genre)

    return createSearchShowsResponse(matchingShows, search.genres, input.page, input.pageSize)
  }
}

function filterByGenre(shows: CachedSearch['shows'], genre: string): CachedSearch['shows'] {
  return shows.filter(show => show.genres.includes(genre))
}
