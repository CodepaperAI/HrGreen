import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

interface LocationPageProps {
  params: { slug: string }
}

const locations: Record<string, {
  name: string
  description: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  email: string
  heroImage: string
  services: string[]
  teamSize: string
}> = {
  'moline-il': {
    name: 'Moline, IL',
    description: 'Our headquarters location serving the Quad Cities area with comprehensive civil engineering and surveying services.',
    address: '1500 River Drive, Suite 200',
    city: 'Moline',
    state: 'IL',
    zip: '61265',
    phone: '(309) 555-0100',
    email: 'moline@hrgreen.com',
    heroImage: '/images/city-aerial2.jpg',
    services: ['Civil Engineering', 'Surveying', 'Land Development', 'Transportation'],
    teamSize: '120+',
  },
  'des-moines-ia': {
    name: 'Des Moines, IA',
    description: 'Serving central Iowa with expertise in water resources and municipal infrastructure projects.',
    address: '4000 Westown Parkway, Suite 100',
    city: 'West Des Moines',
    state: 'IA',
    zip: '50266',
    phone: '(515) 555-0200',
    email: 'desmoines@hrgreen.com',
    heroImage: '/images/construction-building.jpg',
    services: ['Civil Engineering', 'Water Resources', 'Surveying'],
    teamSize: '85+',
  },
  'minneapolis-mn': {
    name: 'Minneapolis, MN',
    description: 'Serving the Twin Cities metropolitan area with comprehensive civil engineering and land development expertise.',
    address: '5550 Industrial Boulevard NE',
    city: 'Minneapolis',
    state: 'MN',
    zip: '55421',
    phone: '(612) 555-0300',
    email: 'minneapolis@hrgreen.com',
    heroImage: '/images/city-skyline2.jpg',
    services: ['Civil Engineering', 'Land Development', 'Surveying', 'Transportation'],
    teamSize: '65+',
  },
  'milwaukee-wi': {
    name: 'Milwaukee, WI',
    description: 'Serving southeastern Wisconsin with expertise in municipal infrastructure and transportation projects.',
    address: '2525 North124th Street, Suite 300',
    city: 'Brookfield',
    state: 'WI',
    zip: '53005',
    phone: '(414) 555-0400',
    email: 'milwaukee@hrgreen.com',
    heroImage: '/images/city-urban2.jpg',
    services: ['Civil Engineering', 'Transportation', 'Water Resources', 'Surveying'],
    teamSize: '55+',
  },
  'denver-co': {
    name: 'Denver, CO',
    description: 'Serving the Rocky Mountain region with expertise in land development and water resources engineering.',
    address: '7400 East Orchard Road, Suite 300',
    city: 'Greenwood Village',
    state: 'CO',
    zip: '80111',
    phone: '(303) 555-0500',
    email: 'denver@hrgreen.com',
    heroImage: '/images/construction-site2.jpg',
    services: ['Civil Engineering', 'Land Development', 'Water Resources', 'Surveying'],
    teamSize: '45+',
  },
  'omaha-ne': {
    name: 'Omaha, NE',
    description: 'Serving Nebraska and the greater Omaha metropolitan area with comprehensive engineering services.',
    address: '10835 John J Pershing Drive, Suite 200',
    city: 'Omaha',
    state: 'NE',
    zip: '68108',
    phone: '(402) 555-0600',
    email: 'omaha@hrgreen.com',
    heroImage: '/images/city-skyline3.jpg',
    services: ['Civil Engineering', 'Water Resources', 'Surveying', 'Construction Services'],
    teamSize: '50+',
  },
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const location = locations[params.slug]
  if (!location) {
    return { title: 'Location Not Found' }
  }
  return {
    title: location.name,
    description: location.description,
  }
}

export default function LocationPage({ params }: LocationPageProps) {
  const location = locations[params.slug]

  if (!location) {
    notFound()
  }

  return (
    <>
      <Hero
        title={location.name}
        subtitle="HR Green Office"
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Projects', href: '/projects' }}
        image={location.heroImage}
      />

      {/* Contact Info */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Heading as="h2" size="display-xl" className="mb-6">
                Contact Information
              </Heading>
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-neutral-100 border border-neutral-200">
                  <div className="text-neutral-500 text-sm font-sans uppercase tracking-wider mb-2">Address</div>
                  <p className="text-neutral-800 font-sans">
                    {location.address}<br />
                    {location.city}, {location.state} {location.zip}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 rounded-xl bg-neutral-100 border border-neutral-200">
                    <div className="text-neutral-500 text-sm font-sans uppercase tracking-wider mb-2">Phone</div>
                    <p className="text-neutral-800 font-sans">{location.phone}</p>
                  </div>
                  <div className="p-6 rounded-xl bg-neutral-100 border border-neutral-200">
                    <div className="text-neutral-500 text-sm font-sans uppercase tracking-wider mb-2">Email</div>
                    <p className="text-neutral-800 font-sans">{location.email}</p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-neutral-100 border border-neutral-200">
                  <div className="text-neutral-500 text-sm font-sans uppercase tracking-wider mb-2">Team Size</div>
                  <p className="text-neutral-800 font-sans">{location.teamSize} employees</p>
                </div>
              </div>
            </div>
            <div>
              <Heading as="h2" size="display-xl" className="mb-6">
                Services at This Location
              </Heading>
              <div className="flex flex-wrap gap-3 mb-8">
                {location.services.map((service) => (
                  <Badge key={service} variant="primary" size="md">
                    {service}
                  </Badge>
                ))}
              </div>
              <div className="p-6 rounded-xl bg-primary-50 border border-primary-100">
                <p className="text-neutral-600 font-sans text-body-base">
                  {location.description}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABlock
        title={`Ready to Connect with ${location.name}?`}
        description="Contact our team to discuss your project requirements."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
