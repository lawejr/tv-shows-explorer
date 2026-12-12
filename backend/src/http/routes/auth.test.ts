import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { createApp } from '../../app.js'

describe('auth routes', () => {
  it.each([undefined, {}, { email: '' }, { email: 'invalid' }])(
    'отклоняет вход с некорректным телом %j',
    async body => {
      const login = request(createApp()).post('/api/auth/login')
      const response = await (body === undefined ? login : login.send(body)).expect(400)
      expect(response.body.error.code).toBe('VALIDATION_ERROR')
    },
  )

  it.each([undefined, 'Basic unexpected', 'Bearer unknown'])(
    'отклоняет проверку сессии и выход с заголовком %s',
    async authorization => {
      const app = createApp()
      const currentUser = request(app).get('/api/auth/me')
      const logout = request(app).post('/api/auth/logout')
      for (const operation of [currentUser, logout]) {
        if (authorization !== undefined) operation.set('Authorization', authorization)
        const response = await operation.expect(401)
        expect(response.body.error.code).toBe('UNAUTHORIZED')
      }
    },
  )

  it('отзывает только текущую сессию одного email', async () => {
    const app = createApp()
    const first = await request(app).post('/api/auth/login').send({ email: ' Alice@example.com ' }).expect(200)
    const second = await request(app).post('/api/auth/login').send({ email: 'alice@example.com' }).expect(200)

    expect(first.body.user).toEqual({ email: 'alice@example.com' })
    expect(second.body.user).toEqual(first.body.user)
    expect(first.body.token).toEqual(expect.any(String))
    expect(second.body.token).toEqual(expect.any(String))
    expect(second.body.token).not.toBe(first.body.token)

    const firstSession = `Bearer ${first.body.token as string}`
    const secondSession = `Bearer ${second.body.token as string}`
    const logout = await request(app).post('/api/auth/logout').set('Authorization', firstSession).expect(204)
    expect(logout.text).toBe('')
    await request(app).get('/api/auth/me').set('Authorization', firstSession).expect(401)
    await request(app).get('/api/auth/me').set('Authorization', secondSession).expect(200, { user: first.body.user })
    await request(app).get('/api/favorites').set('Authorization', secondSession).expect(200, { items: [], total: 0 })
  })
})
