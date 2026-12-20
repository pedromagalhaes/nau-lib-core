import { describe, expect, it } from 'vitest'

import { isAllowedHref } from '../../utils/links'
import {
  sampleArtists,
  sampleFaq,
  sampleNavLinks,
  sampleSchedule,
  sampleTestimonials,
} from '../index'

describe('fixtures', () => {
  it('has the expected sample sizes', () => {
    expect(sampleNavLinks).toHaveLength(2)
    expect(sampleArtists).toHaveLength(3)
    expect(sampleSchedule).toHaveLength(1)
    expect(sampleSchedule[0]!.items).toHaveLength(2)
    expect(sampleTestimonials).toHaveLength(3)
    expect(sampleFaq).toHaveLength(2)
  })

  it('uses only in-page nav links', () => {
    expect(sampleNavLinks.every((l) => isAllowedHref(l.href, []))).toBe(true)
  })

  it('has distinct testimonial authors', () => {
    expect(new Set(sampleTestimonials.map((t) => t.author)).size).toBe(3)
  })
})
