import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { subscribe } from '../newsletter'

const options = { endpoint: 'https://api.example.com/x' }

describe('subscribe', () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    vi.useFakeTimers()
    fetchSpy = vi.spyOn(globalThis, 'fetch')
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('resolves ok after 400 ms for a valid email', async () => {
    const promise = subscribe('a@example.com', options)
    await vi.advanceTimersByTimeAsync(400)
    await expect(promise).resolves.toEqual({ ok: true })
  })

  it('resolves a network failure for a @fail.example email', async () => {
    const promise = subscribe('a@fail.example', options)
    await vi.advanceTimersByTimeAsync(400)
    await expect(promise).resolves.toEqual({ ok: false, reason: 'network' })
  })

  it('never makes a network request', async () => {
    const promise = subscribe('a@example.com', options)
    await vi.advanceTimersByTimeAsync(400)
    await promise
    expect(fetchSpy).not.toHaveBeenCalled()
  })
})
