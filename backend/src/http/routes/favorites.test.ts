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

async function login(app: ReturnType<typeof createApp>, email: string) {
  const response = await request(app).post('/api/auth/login').send({ email }).expect(200)
  return `Bearer ${response.body.token as string}`
}

describe('favorites routes', () => {
  it('добавляет, возвращает и удаляет сериал из избранного', async () => {
    const app = createApp({ favoriteStore: createFavoriteStore() })

    const alice = await login(app, ' Alice@example.com ')
    const bob = await login(app, 'bob@example.com')

    await request(app).get('/api/favorites').expect(401)
    await request(app).get('/api/auth/me').set('Authorization', alice)
      .expect(200, { user: { email: 'alice@example.com' } })
    await request(app).post('/api/favorites').set('Authorization', alice).send(show).expect(201, show)
    const parallelAlice = await login(app, 'alice@example.com')
    await request(app).get('/api/favorites').set('Authorization', parallelAlice)
      .expect(200, { items: [show], total: 1 })
    await request(app).get('/api/favorites').set('Authorization', bob).expect(200, { items: [], total: 0 })
    await request(app).delete('/api/favorites/42').set('Authorization', bob).expect(404)

    await request(app).post('/api/auth/logout').set('Authorization', alice).expect(204)
    await request(app).get('/api/favorites').set('Authorization', alice).expect(401)
    await request(app).get('/api/favorites').set('Authorization', parallelAlice)
      .expect(200, { items: [show], total: 1 })

    const aliceAgain = await login(app, 'alice@example.com')
    await request(app).get('/api/favorites').set('Authorization', aliceAgain).expect(200, { items: [show], total: 1 })
    await request(app).delete('/api/favorites/42').set('Authorization', aliceAgain).expect(200, show)
    await request(app).get('/api/favorites').set('Authorization', aliceAgain).expect(200, { items: [], total: 0 })
  })

  it('сохраняет независимые записи одного сериала для двух пользователей', async () => {
    const app = createApp()
    const alice = await login(app, 'alice@example.com')
    const bob = await login(app, 'bob@example.com')

    await request(app).post('/api/favorites').set('Authorization', alice).send(show).expect(201, show)
    await request(app).post('/api/favorites').set('Authorization', bob).send(show).expect(201, show)
    await request(app).delete('/api/favorites/42').set('Authorization', alice).expect(200, show)

    await request(app).get('/api/favorites').set('Authorization', alice).expect(200, { items: [], total: 0 })
    await request(app).get('/api/favorites').set('Authorization', bob).expect(200, { items: [show], total: 1 })
  })

  it('отклоняет все операции с избранным для гостя', async () => {
    const app = createApp()
    const responses = await Promise.all([
      request(app).get('/api/favorites').expect(401),
      request(app).post('/api/favorites').send(show).expect(401),
      request(app).delete('/api/favorites/42').expect(401),
    ])

    for (const response of responses) {
      expect(response.body.error.code).toBe('UNAUTHORIZED')
    }
  })

  it('возвращает осмысленные ошибки для некорректного или отсутствующего сериала', async () => {
    const app = createApp({ favoriteStore: createFavoriteStore() })

    const authorization = await login(app, 'alice@example.com')
    const [invalid, invalidId, missing] = await Promise.all([
      request(app).post('/api/favorites').set('Authorization', authorization).send({ id: 'nope' }),
      request(app).delete('/api/favorites/nope').set('Authorization', authorization),
      request(app).delete('/api/favorites/42').set('Authorization', authorization),
    ])

    expect(invalid.status).toBe(400)
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR')
    expect(invalidId.status).toBe(400)
    expect(invalidId.body.error.code).toBe('VALIDATION_ERROR')
    expect(missing.status).toBe(404)
    expect(missing.body.error.code).toBe('FAVORITE_NOT_FOUND')
  })
})
