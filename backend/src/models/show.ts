import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

export const showSchema = z
  .object({
    id: z.number().int().positive().openapi({ example: 101 }),
    title: z.string().min(1).openapi({ example: 'Example Show' }),
    premiered: z.string().nullable().openapi({ example: '2020-09-15' }),
    genres: z.array(z.string()).openapi({ example: ['Comedy'] }),
    rating: z.number().nullable().openapi({ example: 8.2 }),
    summary: z.string().nullable().openapi({ example: 'Описание сериала.' }),
    poster: z.string().url().nullable().openapi({ example: null }),
  })
  .openapi('Show')

export type Show = z.infer<typeof showSchema>
