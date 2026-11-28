import { convert } from 'html-to-text'
import type { Show } from '../../models/show.js'
import type { TvmazeSearchResponse } from './schema.js'

type TvmazeShow = TvmazeSearchResponse[number]['show']

function toText(summary: string | null | undefined): string | null {
  if (summary === null || summary === undefined) return null

  const text = convert(summary, { wordwrap: false }).trim()
  return text || null
}

export function mapTvmazeShow(show: TvmazeShow): Show {
  return {
    id: show.id,
    title: show.name,
    premiered: show.premiered ?? null,
    genres: show.genres ?? [],
    rating: show.rating?.average ?? null,
    summary: toText(show.summary),
    poster: show.image?.medium ?? null,
  }
}
