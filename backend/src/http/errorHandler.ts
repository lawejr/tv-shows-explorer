import type { ErrorRequestHandler } from 'express'
import { AppError } from '../errors/AppError.js'
import type { Logger } from '../logger/index.js'

export function createErrorHandler(logger: Logger): ErrorRequestHandler {
  return (error, _request, response, _next) => {
    void _next

    if (error instanceof AppError) {
      response.status(error.status).json({
        error: {
          code: error.code,
          message: error.message,
          ...(error.details === undefined ? {} : { details: error.details }),
        },
      })
      return
    }

    logger.error('Unhandled server error', { error })
    response.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'На сервере произошла непредвиденная ошибка.',
      },
    })
  }
}
