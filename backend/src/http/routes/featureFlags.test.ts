import request from 'supertest'
import { describe, it } from 'vitest'
import { createApp } from '../../app.js'

describe('feature flags', () => {
  const path = '/api/feature-flags'

  const defaults = { newBlueRayDesign: false, developerPanel: true }

  it('shares independent flags across clients and supports repeated writes', async () => {
    const app = createApp()
    await request(app).get(path).expect('Cache-Control', 'no-store').expect(200, defaults)
    await request(app).get(path + '/another?enabled=true').expect(200)
    const enable = path + '/newBlueRayDesign?enabled=true'
    await request(app).get(enable).expect(200)
    await request(app).get(enable).expect(200)
    await request(app).get(path).expect(200, { ...defaults, newBlueRayDesign: true, another: true })
    await request(app).get(path + '/newBlueRayDesign?enabled=false').expect(200, { ...defaults, another: true })
  })

  it('sets flags through POST using a boolean JSON value', async () => {
    const app = createApp()
    const endpoint = path + '/newBlueRayDesign'
    await request(app).post(endpoint).send({ enabled: true }).expect(200, { ...defaults, newBlueRayDesign: true })
    await request(app).post(endpoint).send({ enabled: 'false' }).expect(400)
    await request(app).get(path).expect(200, { ...defaults, newBlueRayDesign: true })
    await request(app).post(endpoint).send({ enabled: false }).expect(200, defaults)
  })

  it('rejects invalid writes without changing the snapshot', async () => {
    const app = createApp()
    for (const suffix of ['newBlueRayDesign', 'a?enabled=0', 'a?enabled=true&enabled=false', 'bad%20name?enabled=true']) {
      await request(app).get(path + '/' + suffix).expect(400)
    }
    await request(app).head(path + '/newBlueRayDesign?enabled=true').expect(405)
    await request(app).get(path).expect(200, defaults)
  })
})
