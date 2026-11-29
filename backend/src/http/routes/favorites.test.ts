import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { createApp } from '../../app.js'
import { createFavoriteStore } from '../../stores/favoriteStore.js'

const show = {
  id: 42,
  title: 'The Example Show',
  premiered: '2020-01-01',
  genres: ['Drama'],
  rating: 8.4,
  summary: 'Example summary.',
  poster: null,
}

describe('favorites routes', () => {
  it('добавляет, возвращает и удаляет сериал из избранного', async () => {
    const app = createApp({ favoriteStore: createFavoriteStore() })

    await request(app).get('/api/favorites').expect(200, { items: [], total: 0 })

    const added = await request(app).post('/api/favorites').send(show).expect(201)
    expect(added.body).toEqual({ items: [show], total: 1 })

    await request(app).get('/api/favorites').expect(200, { items: [show], total: 1 })
    await request(app).delete('/api/favorites/42').expect(200, { items: [], total: 0 })
  })

  it('возвращает осмысленные ошибки для некорректного или отсутствующего сериала', async () => {
    const app = createApp({ favoriteStore: createFavoriteStore() })

    const [invalid, missing] = await Promise.all([
      request(app).post('/api/favorites').send({ id: 'nope' }),
      request(app).delete('/api/favorites/42'),
    ])

    expect(invalid.status).toBe(400)
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR')
    expect(missing.status).toBe(404)
    expect(missing.body.error.code).toBe('FAVORITE_NOT_FOUND')
  })
})
