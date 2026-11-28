import type { Show } from '../../types'

interface BackendShow {
  id: number
  title: string
  premiered: string | null
  genres: string[]
  rating: number | null
  summary: string | null
  poster: string | null
}

export interface SearchMeta {
  page: number
  pageSize: number
  total: number
  totalPages: number
  nextPage: number | null
}

interface BackendSearchShowsResponse {
  items: BackendShow[]
  genres: string[]
  meta: SearchMeta
}

export interface SearchShowsResult {
  shows: Show[]
  genres: string[]
  meta: SearchMeta
}

export interface SearchShowsParams {
  query: string
  genre: string | null
  page: number
  pageSize: number
}

function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
}

function mapShow(show: BackendShow): Show {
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

export async function searchShows(
  params: SearchShowsParams,
  signal: AbortSignal,
): Promise<SearchShowsResult> {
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
  const result: BackendSearchShowsResponse = await response.json()

  return {
    shows: result.items.map(mapShow),
    genres: result.genres,
    meta: result.meta,
  }
}
