const URL_LIKE = /^\s*(https?:|javascript:|data:|vbscript:|mailto:|\/\/)/i

function isAllowedDomain(host: string, allowedDomains: readonly string[]): boolean {
  const domain = host.toLowerCase()
  return allowedDomains.some((d) => domain === d || domain.endsWith(`.${d}`))
}

export function looksLikeUrl(value: string): boolean {
  return URL_LIKE.test(value)
}

export function isAllowedHref(href: string, allowedDomains: readonly string[]): boolean {
  if (/^#[A-Za-z0-9_-]*$/.test(href)) return true

  if (href.startsWith('mailto:')) {
    const address = href.slice('mailto:'.length).split('?')[0] ?? ''
    const match = /^[^@\s/]+@([A-Za-z0-9.-]+)$/.exec(address)
    return match !== null && isAllowedDomain(match[1]!, allowedDomains)
  }

  if (href.startsWith('https://')) {
    try {
      const url = new URL(href)
      return (
        url.protocol === 'https:' &&
        !url.username &&
        !url.password &&
        isAllowedDomain(url.hostname, allowedDomains)
      )
    } catch {
      return false
    }
  }

  return false
}

export function safeHref(href: string, allowedDomains: readonly string[]): string {
  return isAllowedHref(href, allowedDomains) ? href : '#'
}

// Every href, and every value that looks like a URL, anywhere in a content object.
export function collectLinks(
  value: unknown,
  path = '',
  out: [string, string][] = [],
): [string, string][] {
  if (typeof value === 'string') {
    if (path.endsWith('.href') || looksLikeUrl(value)) out.push([path, value])
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => collectLinks(item, `${path}[${i}]`, out))
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) collectLinks(item, `${path}.${key}`, out)
  }
  return out
}
