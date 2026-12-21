import { extendZodWithOpenApi, OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'
import { showSchema } from '../models/show.js'
import { searchShowsResponseSchema } from '../tasks/searchShows/response.js'
import { favoritesResponseSchema } from '../tasks/favorites/index.js'
import { flagBody, flagParams, flagQuery } from '../tasks/featureFlags/index.js'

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

registry.registerComponent('securitySchemes', 'bearerAuth', {
  type: 'http',
  scheme: 'bearer',
  description: 'Токен, выданный при входе по email.',
})

const sessionUserSchema = z.object({
  email: z.email().openapi({ example: 'alice@example.com' }),
})
const unauthorizedResponse = {
  description: 'Токен отсутствует или сессия недействительна',
  content: {
    'application/json': {
      schema: errorSchema,
      example: { error: { code: 'UNAUTHORIZED', message: 'Требуется вход.' } },
    },
  },
}

registry.registerPath({
  method: 'post',
  path: '/api/auth/login',
  summary: 'Войти по email',
  request: {
    body: {
      required: true,
      content: { 'application/json': { schema: sessionUserSchema } },
    },
  },
  responses: {
    200: {
      description: 'Новый токен и пользователь с нормализованным email',
      content: {
        'application/json': {
          schema: z.object({
            token: z.string().openapi({ example: 'example-token' }),
            user: sessionUserSchema,
          }),
        },
      },
    },
    400: {
      description: 'Некорректный email',
      content: { 'application/json': { schema: errorSchema } },
    },
  },
})

registry.registerPath({
  method: 'get',
  path: '/api/auth/me',
  summary: 'Получить текущего пользователя',
  security: [{ bearerAuth: [] }],
  responses: {
    200: {
      description: 'Пользователь текущей сессии',
      content: { 'application/json': { schema: z.object({ user: sessionUserSchema }) } },
    },
    401: unauthorizedResponse,
  },
})

registry.registerPath({
  method: 'post',
  path: '/api/auth/logout',
  summary: 'Завершить текущую сессию',
  security: [{ bearerAuth: [] }],
  responses: {
    204: { description: 'Токен текущей сессии отозван, тело ответа отсутствует' },
    401: unauthorizedResponse,
  },
})

registry.registerPath({
  method: 'get',
  path: '/api/favorites',
  summary: 'Получить избранное',
  security: [{ bearerAuth: [] }],
  responses: {
    401: unauthorizedResponse,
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
  security: [{ bearerAuth: [] }],
  request: {
    body: {
      required: true,
      content: { 'application/json': { schema: showSchema } },
    },
  },
  responses: {
    401: unauthorizedResponse,
    201: {
      description: 'Сохранённый сериал',
      content: { 'application/json': { schema: showSchema } },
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
  security: [{ bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().regex(/^[1-9]\d*$/) }),
  },
  responses: {
    401: unauthorizedResponse,
    200: {
      description: 'Удалённый сериал',
      content: { 'application/json': { schema: showSchema } },
    },
    400: {
      description: 'Некорректный идентификатор сериала',
      content: { 'application/json': { schema: errorSchema } },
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

const flagsResponse = {
  description: 'Текущие значения флагов для всех пользователей',
  content: { 'application/json': { schema: z.record(z.string(), z.boolean()) } },
}

registry.registerPath({
  method: 'get',
  path: '/api/feature-flags',
  summary: 'Получить флаги',
  responses: { 200: flagsResponse },
})

registry.registerPath({
  method: 'get',
  path: '/api/feature-flags/{name}',
  summary: 'Установить значение флага для всех пользователей',
  request: { params: flagParams, query: flagQuery },
  responses: {
    200: flagsResponse,
    400: {
      description: 'Некорректное имя или значение флага',
      content: { 'application/json': { schema: errorSchema } },
    },
  },
})

registry.registerPath({
  method: 'post',
  path: '/api/feature-flags/{name}',
  summary: 'Установить значение флага для всех пользователей',
  request: {
    params: flagParams,
    body: { required: true, content: { 'application/json': { schema: flagBody } } },
  },
  responses: {
    200: flagsResponse,
    400: {
      description: 'Некорректное имя или значение флага',
      content: { 'application/json': { schema: errorSchema } },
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
