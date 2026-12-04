import { describe, expect, it } from 'vitest'
import { createCacheStore } from './cacheStore.js'

describe('cacheStore', () => {
  it('возвращает запись до TTL и удаляет её на границе TTL', () => {
    let currentTime = 1_000
    const store = createCacheStore<string>(300_000, () => currentTime)

    store.set('office', 'data')
    currentTime = 300_999
    expect(store.get('office')).toBe('data')

    currentTime = 301_000
    expect(store.get('office')).toBeUndefined()
  })
})
