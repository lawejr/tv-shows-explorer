import type { Request } from 'express'

export function readBearerToken(request: Request): string | undefined {
  const authorization = request.get('authorization')
  return authorization?.match(/^Bearer +([A-Za-z0-9_-]+)$/i)?.[1]
}
