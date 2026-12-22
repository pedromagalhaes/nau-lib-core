import { describe, it, expect } from 'vitest'
import {
  compareNumbers,
  formatCount,
  formatDate,
  formatDuration,
  formatShare,
  formatUsd,
} from '../../index'
describe('localized values', () => {
  it('uses the supplied locale, UTC dates and sub-cent precision', () => {
    expect(formatCount(1234, 'en-GB')).toBe('1,234')
    expect(formatUsd(0.007, 'pt-PT')).toContain('0,007')
    expect(formatDate('2026-01-01T01:00:00+01:00', 'en-GB')).toContain('00:00')
    expect(formatDuration(59999, 'en-GB')).toBe('1 min')
    expect(formatShare(0.873, 'en-GB')).toBe('87%')
    for (const fn of [formatDuration, formatShare, formatUsd]) expect(fn(null, 'pt-PT')).toBe('-')
  })
  it('keeps missing values last in both directions', () => {
    for (const direction of ['asc', 'desc'] as const) {
      expect(compareNumbers(null, 1, direction)).toBeGreaterThan(0)
      expect(compareNumbers(1, null, direction)).toBeLessThan(0)
      expect(compareNumbers(null, null, direction)).toBe(0)
    }
    expect(compareNumbers(1, 2)).toBeLessThan(0)
    expect(compareNumbers(1, 2, 'desc')).toBeGreaterThan(0)
  })
})
