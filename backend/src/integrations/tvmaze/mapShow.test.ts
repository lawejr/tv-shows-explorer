import { describe, expect, it } from 'vitest'
import { mapTvmazeShow } from './mapShow.js'

describe('mapTvmazeShow', () => {
  it('преобразует HTML, nullable-поля и рейтинг 0', () => {
    const show = mapTvmazeShow({
      id: 1,
      name: 'Office',
      genres: ['Comedy'],
      premiered: null,
      rating: { average: 0 },
      summary: '<p>Tom &amp; Jerry</p>',
      image: null,
    })

    expect(show).toEqual({
      id: 1,
      title: 'Office',
      premiered: null,
      genres: ['Comedy'],
      rating: 0,
      summary: 'Tom & Jerry',
      poster: null,
    })
  })
})
