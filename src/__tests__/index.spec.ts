import { describe, expect, it } from 'vitest'

describe('package entry', () => {
  it('loads', async () => {
    await expect(import('../index')).resolves.toBeTypeOf('object')
  })
})
