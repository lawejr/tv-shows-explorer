import type { RequestHandler } from 'express'
import type { Logger } from '../logger/index.js'

export function createRequestLogger(logger: Logger): RequestHandler {
  return (request, response, next) => {
    const startedAt = performance.now()

    response.once('finish', () => {
      logger.info('Incoming API request', {
        method: request.method,
        path: request.originalUrl,
        status: response.statusCode,
        durationMs: Math.round(performance.now() - startedAt),
      })
    })

    next()
  }
}
