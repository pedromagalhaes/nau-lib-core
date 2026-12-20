export type Locale = 'en' | 'de' | 'fr'

export interface NavLink {
  label: string
  href: string
}

export interface Highlight {
  title: string
  text: string
}

export interface ScheduleItem {
  time: string
  event: string
  venue: string
}

export interface ScheduleDay {
  label: string
  items: ScheduleItem[]
}

export interface Artist {
  name: string
  discipline: string
  country: string
}

export interface Testimonial {
  quote: string
  author: string
}

export interface FaqItem {
  question: string
  answer: string
}
