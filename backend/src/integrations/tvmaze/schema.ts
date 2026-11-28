import { z } from 'zod'

const tvmazeShowSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  premiered: z.string().nullable().optional(),
  genres: z.array(z.string()).optional(),
  rating: z
    .object({ average: z.number().nullable().optional() })
    .optional(),
  summary: z.string().nullable().optional(),
  image: z
    .object({ medium: z.string().url().optional() })
    .nullable()
    .optional(),
})

export const tvmazeSearchResponseSchema = z.array(z.object({ show: tvmazeShowSchema }))

export type TvmazeSearchResponse = z.infer<typeof tvmazeSearchResponseSchema>
