import { z } from 'zod'
import { showSchema, type Show } from '../../models/show.js'

export const searchShowsResponseSchema = z.object({
  items: z.array(showSchema),
  genres: z.array(z.string()),
  meta: z.object({
    page: z.number().int().positive(),
    pageSize: z.number().int().positive().max(50),
    total: z.number().int().nonnegative(),
    totalPages: z.number().int().nonnegative(),
    nextPage: z.number().int().positive().nullable(),
  }),
})

export type SearchShowsResponse = z.infer<typeof searchShowsResponseSchema>

export function createSearchShowsResponse(
  shows: Show[],
  genres: string[],
  requestedPage: number,
  pageSize: number,
): SearchShowsResponse {
  const total = shows.length
  const totalPages = Math.ceil(total / pageSize)
  const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages)
  const start = (page - 1) * pageSize

  return {
    items: shows.slice(start, start + pageSize),
    genres,
    meta: {
      page,
      pageSize,
      total,
      totalPages,
      nextPage: page < totalPages ? page + 1 : null,
    },
  }
}
