import { z } from 'zod'
import { AppError } from '../../errors/AppError.js'
import type { FeatureFlagStore } from '../../stores/featureFlagStore.js'

export const flagParams = z.object({ name: z.string().regex(/^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/) })
export const flagQuery = z.strictObject({ enabled: z.enum(['true', 'false']) })

export const flagBody = z.strictObject({ enabled: z.boolean() })

export function createFeatureFlagTasks(store: FeatureFlagStore) {
  function setFlag(params: unknown, enabled: boolean) {
    const key = flagParams.safeParse(params)
    if (!key.success) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Проверьте имя флага.')
    }
    store.set(key.data.name, enabled)
    return store.snapshot()
  }

  return {
    getFlags: store.snapshot,
    setFlagFromQuery(params: unknown, query: unknown) {
      const value = flagQuery.safeParse(query)
      if (!value.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Укажите enabled=true или enabled=false.')
      }
      return setFlag(params, value.data.enabled === 'true')
    },
    setFlagFromBody(params: unknown, body: unknown) {
      const value = flagBody.safeParse(body)
      if (!value.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Укажите логическое значение enabled в теле запроса.')
      }
      return setFlag(params, value.data.enabled)
    },
  }
}
