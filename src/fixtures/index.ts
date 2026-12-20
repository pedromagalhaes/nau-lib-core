import type { Artist, FaqItem, NavLink, ScheduleDay, Testimonial } from '../models/index.js'

export const sampleNavLinks = [
  { label: 'Programme', href: '#programme' },
  { label: 'Visit', href: '#visit' },
] satisfies NavLink[]

export const sampleArtists = [
  { name: 'Ilse Varga', discipline: 'Light installation', country: 'Austria' },
  { name: 'Tomas Lind', discipline: 'Kinetic sculpture', country: 'Sweden' },
  { name: 'Mira Okafor', discipline: 'Projection art', country: 'Nigeria' },
] satisfies Artist[]

export const sampleSchedule = [
  {
    label: 'Opening night',
    items: [
      { time: '18:00', event: 'Doors open', venue: 'Main hall' },
      { time: '19:30', event: 'Artist talk', venue: 'Courtyard' },
    ],
  },
] satisfies ScheduleDay[]

export const sampleTestimonials = [
  { quote: 'The room felt like a different evening.', author: 'Visitor A' },
  { quote: 'Every piece invited a second look.', author: 'Visitor B' },
  { quote: 'A calm and generous exhibition.', author: 'Visitor C' },
] satisfies Testimonial[]

export const sampleFaq = [
  {
    question: 'Are tickets needed?',
    answer: 'Entry is free, but places are limited, so booking ahead is recommended.',
  },
  {
    question: 'Is the venue accessible?',
    answer: 'All floors are reachable by ramp or lift.',
  },
] satisfies FaqItem[]
