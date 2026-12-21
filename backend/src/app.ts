import cors from 'cors'
import express, { type Express } from 'express'
import { config } from './config.js'
import { AppError } from './errors/AppError.js'
import { createErrorHandler } from './http/errorHandler.js'
import { createFeatureFlagsRouter } from './http/routes/featureFlags.js'
import { createRequestLogger } from './http/requestLogger.js'
import { createAuthRouter } from './http/routes/auth.js'
import { docsRouter } from './http/routes/docs.js'
import { createFavoritesRouter } from './http/routes/favorites.js'
import { healthRouter } from './http/routes/health.js'
import { createShowsRouter } from './http/routes/shows.js'
import { createTvmazeClient, type CachedSearch, type TvmazeClient } from './integrations/tvmaze/searchShows.js'
import { createCacheStore, type CacheStore } from './stores/cacheStore.js'
import { createFeatureFlagStore } from './stores/featureFlagStore.js'
import { createFavoriteStore, type FavoriteStore } from './stores/favoriteStore.js'
import { createSessionStore } from './stores/sessionStore.js'
import { createAuthTasks } from './tasks/auth/index.js'
import { createFeatureFlagTasks } from './tasks/featureFlags/index.js'
import { createSearchShowsTask } from './tasks/searchShows/index.js'
import { createConsoleLogger, type Logger } from './logger/index.js'

export interface AppDependencies {
  cacheStore?: CacheStore<CachedSearch>
  tvmazeClient?: TvmazeClient
  logger?: Logger
  corsOrigin?: string
  favoriteStore?: FavoriteStore
}

export function createApp(dependencies: AppDependencies = {}): Express {
  const app = express()
  const logger = dependencies.logger ?? createConsoleLogger(config.loggingEnabled)
  const corsOrigin = dependencies.corsOrigin ?? config.corsOrigin
  const cacheStore = dependencies.cacheStore ?? createCacheStore<CachedSearch>(config.cacheTtlMs)
  const favoriteStore = dependencies.favoriteStore ?? createFavoriteStore()
  const tvmazeClient = dependencies.tvmazeClient ?? createTvmazeClient(config.tvmazeTimeoutMs, logger)
  const authTasks = createAuthTasks(createSessionStore())
  const searchShows = createSearchShowsTask(cacheStore, tvmazeClient)

  app.disable('x-powered-by')
  if (corsOrigin !== undefined) app.use(cors({ origin: corsOrigin }))
  app.use('/api', (_request, response, next) => {
    response.set('Cache-Control', 'no-store')
    next()
  })
  app.use('/api', createRequestLogger(logger))
  app.use(express.json())
  app.use('/api/shows', createShowsRouter(searchShows, config.defaultPageSize))
  app.use('/api/auth', createAuthRouter(authTasks))
  app.use('/api/favorites', createFavoritesRouter(favoriteStore, authTasks.getCurrentUser))
  const flags = createFeatureFlagTasks(createFeatureFlagStore())
  app.use('/api/feature-flags', createFeatureFlagsRouter(flags))
  app.use('/api/health', healthRouter)
  app.use('/api', docsRouter)
  app.use('/api', (_request, _response, next) => {
    next(new AppError(404, 'NOT_FOUND', 'API-маршрут не найден.'))
  })
  app.use(createErrorHandler(logger))

  return app
}
