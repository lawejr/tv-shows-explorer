export interface LogContext {
  [key: string]: unknown
}

export interface Logger {
  info(message: string, context?: LogContext): void
  error(message: string, context?: LogContext): void
}

export const silentLogger: Logger = {
  info() {},
  error() {},
}

export function createConsoleLogger(enabled: boolean): Logger {
  if (!enabled) return silentLogger

  return {
    info(message, context) {
      console.info(message, context)
    },
    error(message, context) {
      console.error(message, context)
    },
  }
}
