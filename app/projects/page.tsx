import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { ProjectCardGrid } from '@/components/sections/ProjectCard'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore HR Green\'s portfolio of civil engineering and surveying projects across transportation, water resources, land development, and more.',
}

const projects = [
  {
    title: 'Interstate 74 Highway Expansion',
    description: 'A major highway expansion project improving connectivity and safety for over 50,000 daily commuters across three counties.',
    href: '/projects/interstate-74-expansion',
    image: '/images/highway-road.jpg',
    category: 'Transportation',
    location: 'Illinois',
  },
  {
    title: 'Riverside Water Treatment Facility',
    description: 'State-of-the-art water treatment facility serving 200,000 residents with clean, safe drinking water.',
    href: '/projects/riverside-water-facility',
    image: '/images/water-facility.jpg',
    category: 'Water Resources',
    location: 'Iowa',
  },
  {
    title: 'Greenfield Commerce Park',
    description: '500-acre mixed-use development including infrastructure design for roads, utilities, and drainage systems.',
    href: '/projects/greenfield-commerce-park',
    image: '/images/land-development.jpg',
    category: 'Land Development',
    location: 'Minnesota',
  },
  {
    title: 'Metro Transit Hub',
    description: 'Modern transit center integrating multiple transportation modes for seamless commuter experience.',
    href: '/projects/metro-transit-hub',
    image: '/images/transportation-highway.jpg',
    category: 'Transportation',
    location: 'Wisconsin',
  },
  {
    title: 'Summit Peak Residential Development',
    description: 'Master-planned residential community with comprehensive civil engineering and surveying services.',
    href: '/projects/summit-peak-residential',
    image: '/images/residential-building.jpg',
    category: 'Land Development',
    location: 'Colorado',
  },
  {
    title: 'Regional Wastewater Upgrade',
    description: 'Major wastewater treatment facility expansion meeting growing regional demands.',
    href: '/projects/regional-wastewater-upgrade',
    image: '/images/water-facility.jpg',
    category: 'Water Resources',
    location: 'Nebraska',
  },
]

export default function ProjectsPage() {
  return (
    <>
      <Hero
        title="Our Projects"
        subtitle="Engineering Excellence Across the Nation"
        description="Explore our portfolio of successful infrastructure projects that demonstrate our commitment to quality, innovation, and client success."
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Services', href: '/services' }}
        image="/images/transportation-highway.jpg"
      />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <ProjectCardGrid
            projects={projects}
          />
        </div>
      </section>

      <CTABlock
        title="Have a Project in Mind?"
        description="Let's discuss how HR Green can bring our expertise to your next infrastructure project."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
