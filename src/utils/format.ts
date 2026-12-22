export function formatUsd(value: number | null, locale: string): string {
  if (value === null) return '-'
  // Up to 3 decimals for sub-cent values so 0.007 does not render as $0.00.
  const small = value > 0 && value < 0.01
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 2,
    maximumFractionDigits: small ? 3 : 2,
  }).format(value)
}

export function formatDuration(ms: number | null, locale: string): string {
  if (ms === null) return '-'
  const totalSeconds = Math.round(ms / 1000)
  const unit = (value: number, unit: 'minute' | 'second') =>
    new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'short' }).format(value)

  if (totalSeconds < 60) return unit(totalSeconds, 'second')
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (seconds === 0) return unit(minutes, 'minute')
  return `${unit(minutes, 'minute')} ${unit(seconds, 'second')}`
}

export function formatDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(iso))
}

export function formatShare(value: number | null, locale: string): string {
  if (value === null) return '-'
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatCount(value: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(value)
}
