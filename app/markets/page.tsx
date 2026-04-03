import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { MarketCardGrid } from '@/components/sections/MarketCard'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'Markets',
  description:
    'HR Green serves public sector, private sector, and utility markets with specialized civil engineering and surveying expertise.',
}

const markets = [
  {
    title: 'Public Sector',
    description:
      'Municipal, county, and state agencies trust HR Green for infrastructure projects that serve communities across the nation.',
    href: '/markets/public-sector',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Private Sector',
    description:
      'Developers and private companies rely on our expertise for land development, commercial, and industrial projects.',
    href: '/markets/private-sector',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Utilities',
    description:
      'Water, wastewater, and utility providers partner with us for critical infrastructure design and project management.',
    href: '/markets/utilities',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

export default function MarketsPage() {
  return (
    <>
      <Hero
        title="Markets We Serve"
        subtitle="Specialized Expertise for Every Sector"
        description="HR Green delivers tailored infrastructure solutions across public, private, and utility markets, understanding the unique requirements of each."
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Projects', href: '/projects' }}
        image="/images/city-urban.jpg"
      />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <MarketCardGrid markets={markets} />
        </div>
      </section>

      <CTABlock
        title="Which Market Are You In?"
        description="Tell us about your project and we'll connect you with the right team."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
