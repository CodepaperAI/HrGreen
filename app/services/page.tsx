import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { ServiceCardGrid } from '@/components/sections/ServiceCard'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'HR Green offers comprehensive civil engineering and surveying services including transportation, water resources, land development, and more.',
}

const services = [
  {
    title: 'Civil Engineering',
    description: 'Full-service civil engineering for transportation, water resources, and site development projects of all scales.',
    href: '/services/civil-engineering',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Surveying',
    description: 'Professional land surveying including boundary, topographic, construction staking, and ALTA/NSPS surveys.',
    href: '/services/surveying',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: 'Land Development',
    description: 'Comprehensive land development services from concept through construction for residential and commercial projects.',
    href: '/services/land-development',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Transportation',
    description: 'Roadway, highway, and multimodal transportation design for public and private infrastructure.',
    href: '/services/transportation',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: 'Water Resources',
    description: 'Stormwater management, flood control, and water distribution systems engineering.',
    href: '/services/water-resources',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: 'Construction Services',
    description: 'Construction administration, inspection, and observation services to ensure project quality.',
    href: '/services/construction',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
]

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Engineering Services"
        subtitle="Comprehensive Civil Engineering & Surveying Solutions"
        description="From initial concept to project completion, HR Green delivers full-service civil engineering and surveying to meet your infrastructure needs."
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Projects', href: '/projects' }}
        image="/images/land-development.jpg"
      />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <ServiceCardGrid
            services={services}
          />
        </div>
      </section>

      <CTABlock
        title="Need Help Choosing a Service?"
        description="Our team can help you identify the right solutions for your project requirements."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
