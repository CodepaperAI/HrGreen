// Type definitions for HR Green

export interface Service {
  slug: string
  title: string
  description: string
  shortDescription: string
  heroImage?: string
  icon?: string
  painPoints?: string[]
  solutions?: string[]
  differentiators?: string[]
  process?: { step: string; title: string; description: string }[]
  faqs?: { question: string; answer: string }[]
  relatedProjects?: string[]
  stats?: { value: string; label: string }[]
}

export interface Market {
  slug: string
  title: string
  description: string
  shortDescription: string
  icon?: string
  image?: string
  services?: string[]
}

export interface Project {
  slug: string
  title: string
  description: string
  category: string
  market?: string
  service?: string
  location?: string
  completionYear?: string
  heroImage?: string
  gallery?: string[]
  stats?: { value: string; label: string }[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export interface Location {
  slug: string
  title: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  email: string
  image?: string
  services?: string[]
  markets?: string[]
  teamSize?: string
}

export interface Insight {
  slug: string
  title: string
  description: string
  category: string
  author: string
  publishedAt: string
  readingTime?: string
  heroImage?: string
  content?: string
}

export interface TrustStat {
  value: string
  label: string
  suffix?: string
}

export interface NavigationItem {
  label: string
  href: string
  children?: NavigationItem[]
}

export interface CTAProps {
  primaryText: string
  primaryHref: string
  secondaryText?: string
  secondaryHref?: string
  variant?: 'primary' | 'secondary' | 'outline'
  align?: 'left' | 'center' | 'right'
}

export interface SectionProps {
  id?: string
  className?: string
  children: React.ReactNode
  variant?: 'default' | 'dark' | 'accent' | 'muted'
}
