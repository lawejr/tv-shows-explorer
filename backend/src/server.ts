import { createApp } from './app.js'
import { config } from './config.js'
import { createConsoleLogger } from './logger/index.js'
import { createCacheStore, startCacheCleanup } from './stores/cacheStore.js'
import { createTvmazeClient, type CachedSearch } from './integrations/tvmaze/searchShows.js'

const cacheStore = createCacheStore<CachedSearch>(config.cacheTtlMs)
const logger = createConsoleLogger(config.loggingEnabled)
const app = createApp({
  cacheStore,
  tvmazeClient: createTvmazeClient(config.tvmazeTimeoutMs, logger),
  logger,
})
const stopCacheCleanup = startCacheCleanup(cacheStore, config.cacheCleanupIntervalMs)
const server = app.listen(config.port, config.host, () => {
  logger.info('Backend started', {
    url: `http://${config.host}:${config.port}`,
  })
})

function shutdown(): void {
  stopCacheCleanup()
  server.close(error => {
    if (error !== undefined) {
      logger.error('Backend shutdown failed', { error })
      process.exitCode = 1
    }
  })
}

process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
