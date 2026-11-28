import { useEffect, useState } from 'react'
import { searchShows } from './tasks/searchShows'
import type { SearchMeta, SearchShowsParams } from './tasks/searchShows'
import type { Show } from '../types'

interface SearchState {
  query: string
  genre: string | null
  page: number
  attempt: number
  shows: Show[]
  genres: string[]
  meta: SearchMeta
  status: 'success' | 'error'
}

const emptyShows: Show[] = []
const emptyGenres: string[] = []

export function useShowSearch(params: SearchShowsParams) {
  const {
    query,
    genre,
    page,
    pageSize,
  } = params
  const term = query.trim()
  const [attempt, setAttempt] = useState(0)
  const [debouncedTerm, setDebouncedTerm] = useState(term)
  const [result, setResult] = useState<SearchState | null>(null)

  useEffect(() => {
    if (term === debouncedTerm) return undefined

    const timer = window.setTimeout(() => {
      setDebouncedTerm(term)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [term, debouncedTerm])

  useEffect(() => {
    if (!debouncedTerm) return undefined

    const controller = new AbortController()
    const search = async () => {
      try {
        const searchResult = await searchShows(
          {
            query: debouncedTerm,
            genre,
            page,
            pageSize,
          },
          controller.signal,
        )
        if (!controller.signal.aborted) {
          setResult({
            query: debouncedTerm,
            genre,
            page,
            attempt,
            shows: searchResult.shows,
            genres: searchResult.genres,
            meta: searchResult.meta,
            status: 'success',
          })
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({
            query: debouncedTerm,
            genre,
            page,
            attempt,
            shows: [],
            genres: [],
            meta: {
              page,
              pageSize,
              total: 0,
              totalPages: 0,
              nextPage: null,
            },
            status: 'error',
          })
        }
      }
    }

    void search()

    return () => {
      controller.abort()
    }
  }, [debouncedTerm, genre, page, pageSize, attempt])

  const current = term
    && result?.query === term
    && result.genre === genre
    && result.page === page
    && result.attempt === attempt
    ? result
    : null
  const previous = result?.status === 'success' ? result : null
  const visible = term ? (current?.status === 'success' ? current : previous) : null
  const isError = current?.status === 'error'
  const isLoading = Boolean(term && (term !== debouncedTerm || !current))
  const onRetry = () => setAttempt(value => value + 1)

  return {
    matches: visible?.shows ?? emptyShows,
    genres: visible?.genres ?? emptyGenres,
    meta: visible?.meta ?? null,
    visibleGenre: visible?.genre ?? null,
    isError,
    isLoading,
    resultKey: visible ? `${visible.query}-${visible.genre}-${visible.meta.page}-${visible.attempt}` : 'empty',
    onRetry,
  }
}
