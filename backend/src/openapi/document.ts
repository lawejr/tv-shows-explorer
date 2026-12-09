import { extendZodWithOpenApi, OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'
import { showSchema } from '../models/show.js'
import { searchShowsResponseSchema } from '../tasks/searchShows/response.js'
import { favoritesResponseSchema } from '../tasks/favorites/index.js'

extendZodWithOpenApi(z)

const registry = new OpenAPIRegistry()

const errorSchema = z
  .object({
    error: z.object({
      code: z.string(),
      message: z.string(),
      details: z
        .array(z.object({ field: z.string(), message: z.string() }))
        .optional(),
    }),
  })
  .openapi('ApiError')

const healthResponseSchema = z.object({ status: z.literal('ok') }).openapi('HealthResponse')

const searchQuerySchema = z.object({
  q: z.string().min(1).max(200).openapi({ description: 'Строка поиска', example: 'office' }),
  genre: z.string().min(1).max(100).optional().openapi({ example: 'Comedy' }),
  page: z.string().regex(/^[1-9]\d*$/).optional().openapi({ default: '1', example: '1' }),
  pageSize: z.string().regex(/^[1-9]\d*$/).optional().openapi({ default: '3', example: '3' }),
})

registry.register('Show', showSchema)
registry.register('SearchShowsResponse', searchShowsResponseSchema)
registry.register('ApiError', errorSchema)
registry.register('HealthResponse', healthResponseSchema)
registry.register('FavoritesResponse', favoritesResponseSchema)

registry.registerPath({
  method: 'get',
  path: '/api/shows',
  summary: 'Поиск сериалов',
  description: 'Выполняет поиск в TVmaze, фильтрует результаты и возвращает одну страницу.',
  request: { query: searchQuerySchema },
  responses: {
    200: {
      description: 'Страница поисковой выдачи',
      content: { 'application/json': { schema: searchShowsResponseSchema } },
    },
    400: {
      description: 'Некорректные параметры запроса',
      content: { 'application/json': { schema: errorSchema } },
    },
    502: {
      description: 'Ошибка TVmaze',
      content: { 'application/json': { schema: errorSchema } },
    },
    503: {
      description: 'TVmaze ограничил запросы',
      content: { 'application/json': { schema: errorSchema } },
    },
    504: {
      description: 'TVmaze не ответил вовремя',
      content: { 'application/json': { schema: errorSchema } },
    },
  },
})

registry.registerPath({
  method: 'get',
  path: '/api/favorites',
  summary: 'Получить избранное',
  responses: {
    200: {
      description: 'Список избранных сериалов',
      content: { 'application/json': { schema: favoritesResponseSchema } },
    },
  },
})

registry.registerPath({
  method: 'post',
  path: '/api/favorites',
  summary: 'Добавить сериал в избранное',
  request: {
    body: {
      content: { 'application/json': { schema: showSchema } },
    },
  },
  responses: {
    201: {
      description: 'Обновлённый список избранного',
      content: { 'application/json': { schema: favoritesResponseSchema } },
    },
    400: {
      description: 'Некорректные данные сериала',
      content: { 'application/json': { schema: errorSchema } },
    },
  },
})

registry.registerPath({
  method: 'delete',
  path: '/api/favorites/{id}',
  summary: 'Удалить сериал из избранного',
  request: {
    params: z.object({ id: z.string().regex(/^[1-9]\d*$/) }),
  },
  responses: {
    200: {
      description: 'Обновлённый список избранного',
      content: { 'application/json': { schema: favoritesResponseSchema } },
    },
    404: {
      description: 'Сериал отсутствует в избранном',
      content: { 'application/json': { schema: errorSchema } },
    },
  },
})

registry.registerPath({
  method: 'get',
  path: '/api/health',
  summary: 'Проверка доступности',
  responses: {
    200: {
      description: 'Процесс сервера работает',
      content: { 'application/json': { schema: healthResponseSchema } },
    },
  },
})

export const openApiDocument = new OpenApiGeneratorV3(registry.definitions).generateDocument({
  openapi: '3.0.3',
  info: {
    title: 'TV Shows Explorer API',
    version: '1.0.0',
  },
})
