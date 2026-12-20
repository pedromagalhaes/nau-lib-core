// @vitest-environment node
import { expect, it } from 'vitest'

it('imports in a non-browser environment without throwing', async () => {
  const mod = await import('../index')
  expect(typeof mod.isValidEmail).toBe('function')
  expect(mod.useTheme().preference.value).toBe('system')
})
