import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero } from '@/components/sections/Hero'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Locations',
  description:
    'Find HR Green office locations across the nation. With 15+ offices, we provide local expertise with consistent quality.',
}

const locations = [
  { name: 'Moline, IL', slug: 'moline-il', address: '1234 River Drive', phone: '(309) 555-0100' },
  { name: 'Des Moines, IA', slug: 'des-moines-ia', address: '5678 Commerce St', phone: '(515) 555-0200' },
  { name: 'Minneapolis, MN', slug: 'minneapolis-mn', address: '910 Industry Blvd', phone: '(612) 555-0300' },
  { name: 'Milwaukee, WI', slug: 'milwaukee-wi', address: '2345 Lake Shore Dr', phone: '(414) 555-0400' },
  { name: 'Denver, CO', slug: 'denver-co', address: '6789 Mountain View Rd', phone: '(303) 555-0500' },
  { name: 'Omaha, NE', slug: 'omaha-ne', address: '3456 Cornhusker Way', phone: '(402) 555-0600' },
]

export default function LocationsPage() {
  return (
    <>
      <Hero
        title="Our Locations"
        subtitle="Serving Clients Across the Nation"
        description="With 15+ office locations, HR Green provides local expertise and responsive service while maintaining consistent quality standards."
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Projects', href: '/projects' }}
        image="/images/city-overview.jpg"
      />

      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Heading as="h2" size="display-3xl" className="mb-6">
              Find Your Local Office
            </Heading>
            <Subheading size="body-lg">
              Each location is staffed with experienced professionals ready to serve your project needs.
            </Subheading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="group p-6 rounded-2xl bg-neutral-100 border border-neutral-200 hover:border-primary-300 hover:bg-neutral-200 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <Heading as="h3" size="display-lg" className="group-hover:text-neutral-500 transition-colors">
                    {location.name}
                  </Heading>
                  <svg className="w-5 h-5 text-neutral-600 group-hover:text-neutral-500 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="space-y-2 text-neutral-500 text-sm font-sans">
                  <p>{location.address}</p>
                  <p>{location.phone}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABlock
        title="Need Help Finding the Right Office?"
        description="Contact our main office and we'll connect you with the best location for your project."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
