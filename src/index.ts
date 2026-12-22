export { getTimeLeft, useCountdown, type TimeLeft } from './composables/useCountdown.js'
export { isValidEmail } from './composables/useEmailValidation.js'
export {
  THEME_STORAGE_KEY,
  applyTheme,
  useTheme,
  type ThemePreference,
} from './composables/useTheme.js'
export { useScrollReveal } from './composables/useScrollReveal.js'
export { collectLinks, isAllowedHref, looksLikeUrl, safeHref } from './utils/links.js'
export { subscribe, type SubscribeOptions, type SubscribeResult } from './services/newsletter.js'
export type {
  Artist,
  FaqItem,
  Highlight,
  Locale,
  NavLink,
  ScheduleDay,
  ScheduleItem,
  Testimonial,
} from './models/index.js'

export { useReducedMotion } from './composables/useReducedMotion.js'
export { useSectionStage, type Later } from './composables/useSectionStage.js'
export { useSteps } from './composables/useSteps.js'
export { compareNumbers, type SortDirection } from './utils/compareNumbers.js'
export { formatCount, formatDate, formatDuration, formatShare, formatUsd } from './utils/format.js'
