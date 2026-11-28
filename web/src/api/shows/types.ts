import type { Show } from '../../ShowsExplorer/types'

export interface BackendShow {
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

export interface SearchShowsParams {
  query: string
  genre: string | null
  page: number
  pageSize: number
}

export interface SearchShowsResult {
  shows: Show[]
  genres: string[]
  meta: SearchMeta
}

export interface SearchQueryData {
  params: SearchShowsParams
  result: SearchShowsResult
}
