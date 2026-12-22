import { createApp, h, ref, nextTick } from 'vue'
import { it, expect, vi, afterEach } from 'vitest'
import { useSectionStage, useSteps } from '../../index'
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
it('schedules active steps and clears timers and motion listeners when disposed', async () => {
  vi.useFakeTimers()
  const removeEventListener = vi.fn<() => void>()
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn<() => void>(),
    removeEventListener,
  }))
  vi.stubGlobal('IntersectionObserver', undefined)
  let count: ReturnType<typeof useSteps> | undefined
  const app = createApp({
    setup() {
      const el = ref<HTMLElement | null>(null)
      const stage = useSectionStage(el)
      count = useSteps(
        {
          get active() {
            return stage.active.value
          },
          later: stage.later,
        },
        () => 2,
      )
      return () => h('section', { ref: el })
    },
  })
  app.mount(document.createElement('div'))
  await nextTick()
  vi.advanceTimersByTime(300)
  expect(count?.value).toBe(1)
  app.unmount()
  vi.advanceTimersByTime(1000)
  expect(count?.value).toBe(1)
  expect(removeEventListener).toHaveBeenCalledOnce()
})
