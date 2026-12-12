import { describe, expect, it } from 'vitest'
import { resolveArticleQuery } from '../content/app/utils/resolveArticleQuery'

describe('inherited article sorting', () => {
  it.each(['ASC', 'DESC'])('keeps a complete %s order and the rest of the query', (direction) => {
    const query = { order: { field: 'rank', direction }, fields: ['title'] }
    expect(resolveArticleQuery(query)).toEqual(query)
  })

  it.each([
    { direction: 'ASC' },
    { field: 'rank' },
    { field: ' ', direction: 'DESC' },
    { field: 'rank', direction: 'invalid' },
  ])('drops incomplete or invalid sorting without losing filters', (order) => {
    const where = [{ field: 'published', operator: '=' as const, value: true }]
    expect(resolveArticleQuery({ order, where })).toEqual({ where, order: undefined })
  })

  it('preserves disabled and absent sorting', () => {
    expect(resolveArticleQuery({ order: false })).toEqual({ order: false })
    expect(resolveArticleQuery()).toBeUndefined()
  })
})
