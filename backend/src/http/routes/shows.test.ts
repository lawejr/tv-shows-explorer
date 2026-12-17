import request from 'supertest'
import { describe, expect, it, vi } from 'vitest'
import { createApp } from '../../app.js'
import type { CachedSearch } from '../../integrations/tvmaze/searchShows.js'
import type { Logger } from '../../logger/index.js'
import { createCacheStore } from '../../stores/cacheStore.js'

const data: CachedSearch = {
  genres: ['Comedy'],
  shows: [
    { id: 1, title: 'A', premiered: null, genres: ['Comedy'], rating: 0, summary: null, poster: null },
  ],
}

describe('GET /api/shows', () => {
  it('возвращает серверную страницу результатов', async () => {
    const tvmazeClient = { searchShows: vi.fn().mockResolvedValue(data) }
    const app = createApp({ cacheStore: createCacheStore(300_000), tvmazeClient })

    const response = await request(app).get('/api/shows?q=office&page=8&pageSize=3')

    expect(response.status).toBe(200)
    expect(response.headers['cache-control']).toBe('no-store')
    expect(response.body.meta).toEqual({ page: 1, pageSize: 3, total: 1, totalPages: 1, nextPage: null })
    expect(response.body.items[0].rating).toBe(0)
  })

  it('отклоняет некорректные параметры', async () => {
    const app = createApp({
      cacheStore: createCacheStore(300_000),
      tvmazeClient: { searchShows: vi.fn() },
    })

    const response = await request(app).get('/api/shows?q=office&page=1.5')

    expect(response.status).toBe(400)
    expect(response.body.error.code).toBe('VALIDATION_ERROR')
  })

  it('возвращает healthcheck', async () => {
    const app = createApp()

    await request(app).get('/api/health').expect(200, { status: 'ok' })
  })

  it('передаёт входящий запрос в абстрактный logger', async () => {
    const logger: Logger = {
      info: vi.fn(),
      error: vi.fn(),
    }
    const app = createApp({ logger })

    await request(app).get('/api/health').expect(200)

    expect(logger.info).toHaveBeenCalledWith(
      'Incoming API request',
      expect.objectContaining({
        method: 'GET',
        path: '/api/health',
        status: 200,
      }),
    )
  })

  it('разрешает настроенный отдельный origin', async () => {
    const app = createApp({ corsOrigin: 'https://frontend.example.com' })

    const response = await request(app)
      .get('/api/health')
      .set('Origin', 'https://frontend.example.com')

    expect(response.headers['access-control-allow-origin']).toBe('https://frontend.example.com')
  })

  it('публикует OpenAPI, Swagger UI и единый ответ 404', async () => {
    const app = createApp()

    const [openApi, docs, missingRoute] = await Promise.all([
      request(app).get('/api/openapi.json'),
      request(app).get('/api/docs/'),
      request(app).get('/api/missing'),
    ])

    expect(openApi.status).toBe(200)
    const { paths, components } = openApi.body
    expect(components.securitySchemes.bearerAuth).toMatchObject({ type: 'http', scheme: 'bearer' })
    expect(paths['/api/shows'].get.security).toBeUndefined()
    expect(paths['/api/auth/login'].post.security).toBeUndefined()
    for (const operation of [
      paths['/api/auth/me'].get,
      paths['/api/auth/logout'].post,
      paths['/api/favorites'].get,
      paths['/api/favorites'].post,
      paths['/api/favorites/{id}'].delete,
    ]) {
      expect(operation.security).toEqual([{ bearerAuth: [] }])
      expect(operation.responses[401]).toBeDefined()
    }
    expect(paths['/api/auth/logout'].post.responses[204].content).toBeUndefined()
    expect(paths['/api/favorites'].post.responses[201].content['application/json'].schema)
      .toEqual({ $ref: '#/components/schemas/Show' })
    expect(paths['/api/favorites/{id}'].delete.responses[200].content['application/json'].schema)
      .toEqual({ $ref: '#/components/schemas/Show' })
    expect(docs.status).toBe(200)
    expect(docs.text).toContain('Swagger UI')
    expect(missingRoute.status).toBe(404)
    expect(missingRoute.body.error.code).toBe('NOT_FOUND')
  })
})
