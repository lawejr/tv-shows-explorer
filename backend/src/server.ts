import { createApp } from './app.js'
import { config } from './config.js'
import { createCacheStore, startCacheCleanup } from './stores/cacheStore.js'
import { createTvmazeClient, type CachedSearch } from './integrations/tvmaze/searchShows.js'

const cacheStore = createCacheStore<CachedSearch>(config.cacheTtlMs)
const app = createApp({
  cacheStore,
  tvmazeClient: createTvmazeClient(config.tvmazeTimeoutMs),
})
const stopCacheCleanup = startCacheCleanup(cacheStore, config.cacheCleanupIntervalMs)
const server = app.listen(config.port, config.host, () => {
  console.info(`Backend запущен на http://${config.host}:${config.port}`)
})

function shutdown(): void {
  stopCacheCleanup()
  server.close(error => {
    if (error !== undefined) {
      console.error(error)
      process.exitCode = 1
    }
  })
}

process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
