import 'dotenv/config'

const defaultPort = 3001
const portPattern = /^\d+$/

function readPort(value: string | undefined): number {
  if (value === undefined || value === '') return defaultPort
  if (!portPattern.test(value)) throw new Error('PORT должен быть положительным целым числом.')

  const port = Number(value)
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT должен быть числом от 1 до 65535.')
  }

  return port
}

function readBoolean(value: string | undefined, name: string): boolean {
  if (value === undefined || value === '') return false
  if (value === 'true') return true
  if (value === 'false') return false

  throw new Error(`${name} должен быть true или false.`)
}

function readCorsOrigin(value: string | undefined): string | undefined {
  if (value === undefined || value === '') return undefined

  try {
    return new URL(value).origin
  } catch {
    throw new Error('CORS_ORIGIN должен быть корректным origin, например https://example.com.')
  }
}

export const config = {
  host: process.env.HOST || '127.0.0.1',
  port: readPort(process.env.PORT),
  tvmazeTimeoutMs: 10_000,
  cacheTtlMs: 300_000,
  cacheCleanupIntervalMs: 60_000,
  defaultPageSize: 3,
  loggingEnabled: readBoolean(process.env.LOGGING_ENABLED, 'LOGGING_ENABLED'),
  corsOrigin: readCorsOrigin(process.env.CORS_ORIGIN),
}
