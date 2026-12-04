import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Logger } from '../../logger/index.js'
import { createTvmazeClient } from './searchShows.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('TvmazeClient', () => {
  it('передаёт исходящий запрос и ответ в абстрактный logger', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify([
      {
        show: {
          id: 1,
          name: 'Office',
        },
      },
    ]))))
    const logger: Logger = {
      info: vi.fn(),
      error: vi.fn(),
    }

    const result = await createTvmazeClient(10_000, logger).searchShows('office')

    expect(result.shows).toHaveLength(1)
    expect(logger.info).toHaveBeenCalledWith(
      'Outgoing TVmaze request',
      expect.objectContaining({
        method: 'GET',
        url: 'https://api.tvmaze.com/search/shows?q=office',
      }),
    )
    expect(logger.info).toHaveBeenCalledWith(
      'Incoming TVmaze response',
      expect.objectContaining({
        status: 200,
      }),
    )
  })
})
