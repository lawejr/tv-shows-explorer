import express, { type Express } from 'express'
import { config } from './config.js'
import { AppError } from './errors/AppError.js'
import { errorHandler } from './http/errorHandler.js'
import { docsRouter } from './http/routes/docs.js'
import { healthRouter } from './http/routes/health.js'
import { createShowsRouter } from './http/routes/shows.js'
import { createTvmazeClient, type CachedSearch, type TvmazeClient } from './integrations/tvmaze/searchShows.js'
import { createCacheStore, type CacheStore } from './stores/cacheStore.js'
import { createSearchShowsTask } from './tasks/searchShows/index.js'

export interface AppDependencies {
  cacheStore?: CacheStore<CachedSearch>
  tvmazeClient?: TvmazeClient
}

export function createApp(dependencies: AppDependencies = {}): Express {
  const app = express()
  const cacheStore = dependencies.cacheStore ?? createCacheStore<CachedSearch>(config.cacheTtlMs)
  const tvmazeClient = dependencies.tvmazeClient ?? createTvmazeClient(config.tvmazeTimeoutMs)
  const searchShows = createSearchShowsTask(cacheStore, tvmazeClient)

  app.disable('x-powered-by')
  app.use('/api', (_request, response, next) => {
    response.set('Cache-Control', 'no-store')
    next()
  })
  app.use('/api/shows', createShowsRouter(searchShows, config.defaultPageSize))
  app.use('/api/health', healthRouter)
  app.use('/api', docsRouter)
  app.use('/api', (_request, _response, next) => {
    next(new AppError(404, 'NOT_FOUND', 'API-маршрут не найден.'))
  })
  app.use(errorHandler)

  return app
}
