import { z } from 'zod'
import { AppError, type ErrorDetail } from '../../errors/AppError.js'

const integerPattern = /^[1-9]\d*$/

const rawSearchQuerySchema = z
  .object({
    q: z.string().trim().min(1).max(200),
    genre: z.string().trim().min(1).max(100).optional(),
    page: z.string().optional(),
    pageSize: z.string().optional(),
  })
  .strict()

export interface SearchShowsInput {
  query: string
  genre: string | null
  page: number
  pageSize: number
}

export function parseSearchShowsInput(query: unknown, defaultPageSize: number): SearchShowsInput {
  const parsed = rawSearchQuerySchema.safeParse(query)
  if (!parsed.success) throw validationError(parsed.error.issues)

  const page = parsePositiveInteger(parsed.data.page, 'page', 1)
  const pageSize = parsePositiveInteger(parsed.data.pageSize, 'pageSize', defaultPageSize)
  if (pageSize > 50) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Некорректные параметры запроса.', [
      { field: 'pageSize', message: 'Допустимо значение от 1 до 50.' },
    ])
  }

  return {
    query: parsed.data.q,
    genre: parsed.data.genre ?? null,
    page,
    pageSize,
  }
}

function parsePositiveInteger(value: string | undefined, field: string, fallback: number): number {
  if (value === undefined) return fallback
  if (!integerPattern.test(value)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Некорректные параметры запроса.', [
      { field, message: 'Ожидается целое положительное число.' },
    ])
  }

  const number = Number(value)
  if (!Number.isSafeInteger(number)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Некорректные параметры запроса.', [
      { field, message: 'Ожидается целое положительное число.' },
    ])
  }

  return number
}

function validationError(issues: z.core.$ZodIssue[]): AppError {
  const details: ErrorDetail[] = issues.map(issue => ({
    field: issue.path.join('.') || 'query',
    message: issue.message,
  }))

  return new AppError(400, 'VALIDATION_ERROR', 'Некорректные параметры запроса.', details)
}
