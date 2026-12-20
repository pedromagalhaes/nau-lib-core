import { describe, expect, it } from 'vitest'
import { isAllowedHref, safeHref } from '../links'

describe('isAllowedHref', () => {
  it.each([
    '#faq',
    '#top',
    'mailto:hello@example.com',
    'https://example.com/press',
    'https://www.example.com',
  ])('allows %s', (href) => {
    expect(isAllowedHref(href, ['example.com'])).toBe(true)
  })

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'http://example.com',
    'https://phishing.other.example/login',
    'https://example.com.other.example',
    'https://example.com@other.example',
    '//other.example',
    '/relative',
    'mailto:help@other.example',
    'mailto:hello@example.com.other.example',
    '#faq onclick=x',
  ])('rejects %s', (href) => {
    expect(isAllowedHref(href, ['example.com'])).toBe(false)
  })

  it('allows only in-page anchors when the allowlist is empty', () => {
    expect(isAllowedHref('#faq', [])).toBe(true)
    expect(isAllowedHref('https://example.com', [])).toBe(false)
    expect(isAllowedHref('mailto:hi@example.com', [])).toBe(false)
    expect(isAllowedHref('javascript:alert(1)', [])).toBe(false)
    expect(safeHref('https://example.com', [])).toBe('#')
  })
})

describe('safeHref', () => {
  it('replaces a rejected link with a harmless anchor', () => {
    expect(safeHref('javascript:alert(1)', ['example.com'])).toBe('#')
    expect(safeHref('#faq', ['example.com'])).toBe('#faq')
  })
})
