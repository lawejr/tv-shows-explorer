import { queryOptions } from '@tanstack/react-query'
import { parseSearchShowsResponse } from './parseSearchShowsResponse'
import type { BackendShow, SearchQueryData, SearchShowsParams, SearchShowsResult } from './types'

const minute = 60_000

function mapShow(show: BackendShow): SearchShowsResult['shows'][number] {
  return {
    id: show.id,
    title: show.title,
    year: show.premiered?.slice(0, 4) ?? '—',
    genres: show.genres,
    rating: show.rating?.toString() ?? '—',
    summary: show.summary ?? 'Описание пока отсутствует.',
    poster: show.poster,
    color: '#94a68a',
  }
}

function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
}

export async function fetchShows(params: SearchShowsParams, signal: AbortSignal): Promise<SearchShowsResult> {
  const searchParams = new URLSearchParams({
    q: params.query,
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
  })
  if (params.genre !== null) searchParams.set('genre', params.genre)

  const response = await fetch(`${getApiBaseUrl()}/api/shows?${searchParams}`, {
    signal,
  })
  if (!response.ok) throw new Error(`Backend: ${response.status}`)

  const data = parseSearchShowsResponse(await response.json())

  return {
    shows: data.items.map(mapShow),
    genres: data.genres,
    meta: data.meta,
  }
}

export const showsQueryOptions = (params: SearchShowsParams) => queryOptions({
  queryKey: ['shows', 'search', params] as const,
  queryFn: async ({ signal }): Promise<SearchQueryData> => ({
    params,
    result: await fetchShows(params, signal),
  }),
  staleTime: minute,
  gcTime: 5 * minute,
  retry: false,
  refetchOnWindowFocus: false,
})

export type { SearchShowsParams } from './types'
