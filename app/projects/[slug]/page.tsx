import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

interface ProjectPageProps {
  params: { slug: string }
}

const projects: Record<string, {
  title: string
  description: string
  category: string
  location: string
  completionYear: string
  heroImage: string
  challenge: string
  solution: string
  outcomes: string[]
  stats: { value: string; label: string }[]
  services: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}> = {
  'interstate-74-expansion': {
    title: 'Interstate 74 Highway Expansion',
    description: 'A major highway expansion improving connectivity and safety for commuters across multiple counties in Illinois.',
    category: 'Transportation',
    location: 'Illinois',
    completionYear: '2024',
    heroImage: '/images/highway-road.jpg',
    challenge: 'The existing corridor was experiencing increased congestion and safety concerns. The project required maintaining traffic flow during construction while meeting environmental and budget requirements.',
    solution: 'HR Green provided comprehensive roadway design, environmental permitting, and construction administration. Our phased construction approach kept traffic flowing while delivering the expanded capacity the region needed.',
    outcomes: [
      'Improved traffic flow and reduced congestion for daily commuters',
      'Enhanced safety through modern median barriers, signage, and lighting improvements',
      'Project delivered within budget expectations',
    ],
    stats: [
      { value: 'Major', label: 'Capacity Expansion' },
      { value: 'Multiple', label: 'Counties Served' },
      { value: 'Enhanced', label: 'Safety Features' },
    ],
    services: ['Transportation', 'Civil Engineering', 'Surveying', 'Construction Services'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Director',
      role: 'Illinois Department of Transportation',
    },
  },
  'riverside-water-facility': {
    title: 'Riverside Water Treatment Facility',
    description: 'A modern water treatment facility providing clean, safe drinking water for the regional community.',
    category: 'Water Resources',
    location: 'Iowa',
    completionYear: '2023',
    heroImage: '/images/water-facility.jpg',
    challenge: 'The aging facility needed to be upgraded to meet current standards while maintaining uninterrupted service to the community throughout construction.',
    solution: 'HR Green designed a modern facility featuring UV disinfection, advanced filtration, and automated monitoring systems. Our phased approach allowed continuous operations—constructing new processes alongside existing infrastructure before cutover.',
    outcomes: [
      'Achieved full compliance with current EPA standards',
      'Modernized treatment processes with improved efficiency',
      'Maintained continuous service throughout construction',
      'Designed for future population growth',
    ],
    stats: [
      { value: 'Modern', label: 'Treatment Facility' },
      { value: 'Compliant', label: 'With Current Standards' },
      { value: 'Continuous', label: 'Service Maintained' },
    ],
    services: ['Water Resources', 'Civil Engineering', 'Construction Services'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Utilities Director',
      role: 'Riverside Municipal Utilities',
    },
  },
  'greenfield-commerce-park': {
    title: 'Greenfield Commerce Park',
    description: 'Mixed-use development with comprehensive infrastructure design for roads, utilities, and drainage.',
    category: 'Land Development',
    location: 'Minnesota',
    completionYear: '2024',
    heroImage: '/images/land-development.jpg',
    challenge: 'Converting raw land into a shovel-ready industrial park required coordinating sanitary sewer, water main, stormwater management, and roadway extensions across multiple jurisdictions with varying requirements.',
    solution: 'HR Green provided full-service civil engineering including master planning, utility coordination, stormwater BMP design, and construction administration. Our integrated approach streamlined regulatory approvals.',
    outcomes: [
      'Mixed-use development with full infrastructure systems',
      'Public roads built to municipal standards',
      'Regional stormwater system protecting downstream waterways',
      'Phased approach enabled tenant investments throughout development',
    ],
    stats: [
      { value: 'Full', label: 'Infrastructure Design' },
      { value: 'Municipal', label: 'Standard Roads' },
      { value: 'Stormwater', label: 'Management System' },
    ],
    services: ['Land Development', 'Civil Engineering', 'Surveying', 'Water Resources'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Development Director',
      role: 'Greenfield Development Partners',
    },
  },
  'metro-transit-hub': {
    title: 'Metro Transit Hub',
    description: 'Modern transit center integrating multiple transportation modes for seamless commuter experience.',
    category: 'Transportation',
    location: 'Wisconsin',
    completionYear: '2024',
    heroImage: '/images/transportation-highway.jpg',
    challenge: 'The existing transit facility was outdated and unable to handle current ridership demands. The project needed to integrate bus, rail, and paratransit services while maintaining operations during construction.',
    solution: 'HR Green designed a modern multimodal facility featuring expanded bus bays, a new passenger concourse, real-time information systems, and improved accessibility throughout. Phased construction kept services running.',
    outcomes: [
      'Expanded capacity for 30% more daily passengers',
      'Seamless integration of bus, rail, and paratransit services',
      'Fully ADA-compliant with modern accessibility features',
      'Real-time passenger information systems throughout',
    ],
    stats: [
      { value: '30%', label: 'Capacity Increase' },
      { value: 'Multimodal', label: 'Service Integration' },
      { value: 'ADA', label: 'Fully Compliant' },
    ],
    services: ['Transportation', 'Civil Engineering', 'Surveying', 'Construction Services'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Transit Director',
      role: 'Metro Transit Authority',
    },
  },
  'summit-peak-residential': {
    title: 'Summit Peak Residential Development',
    description: 'Master-planned residential community with comprehensive civil engineering and surveying services.',
    category: 'Land Development',
    location: 'Colorado',
    completionYear: '2023',
    heroImage: '/images/residential-building.jpg',
    challenge: 'Developing a 400-acre residential community in mountainous terrain required innovative approaches to stormwater management, utility extensions, and roadway design while preserving natural drainage patterns.',
    solution: 'HR Green provided comprehensive land development engineering including detailed grading, stormwater BMP design, utility coordination, and construction administration. Our team worked closely with regulatory agencies to secure permits efficiently.',
    outcomes: [
      '400-acre master-planned community with 800+ lots',
      'Innovative stormwater system protecting mountain waterways',
      'Efficient utility extensions minimizing construction costs',
      'Preserved natural drainage patterns throughout development',
    ],
    stats: [
      { value: '400', label: 'Acres Developed' },
      { value: '800+', label: 'Residential Lots' },
      { value: 'Mountain', label: 'Terrain Challenge' },
    ],
    services: ['Land Development', 'Civil Engineering', 'Surveying', 'Water Resources'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Project Manager',
      role: 'Summit Development LLC',
    },
  },
  'regional-wastewater-upgrade': {
    title: 'Regional Wastewater Upgrade',
    description: 'Major wastewater treatment facility expansion meeting growing regional demands.',
    category: 'Water Resources',
    location: 'Nebraska',
    completionYear: '2023',
    heroImage: '/images/water-facility.jpg',
    challenge: 'The existing facility was operating near capacity and faced increasingly stringent discharge requirements. The expansion needed to accommodate population growth while improving treatment quality.',
    solution: 'HR Green designed a major facility expansion including new aeration basins, enhanced nutrient removal systems, and upgraded UV disinfection. The phased approach maintained treatment capacity throughout construction.',
    outcomes: [
      'Increased treatment capacity by 50%',
      'Achieved compliance with new discharge limits',
      'Energy-efficient aeration system reducing operating costs',
      'Phased construction maintained continuous service',
    ],
    stats: [
      { value: '50%', label: 'Capacity Increase' },
      { value: 'Compliant', label: 'With New Regulations' },
      { value: 'Energy', label: 'Efficient Design' },
    ],
    services: ['Water Resources', 'Civil Engineering', 'Construction Services'],
    testimonial: {
      quote: 'Client testimonial to be added.',
      author: 'Utilities Manager',
      role: 'Regional Sanitation District',
    },
  },
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = projects[params.slug]
  if (!project) {
    return { title: 'Project Not Found' }
  }
  return {
    title: project.title,
    description: project.description,
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects[params.slug]

  if (!project) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/80 to-primary-950/40" />
        </div>

        <div className="relative z-10 w-full pb-16 pt-32">
          <Container>
            <div className="max-w-3xl">
              {/* Breadcrumb */}
              <nav className="mb-6">
                <ol className="flex items-center gap-2 text-sm font-sans">
                  <li><Link href="/projects" className="text-primary-500 hover:text-primary-500 transition-colors">Projects</Link></li>
                  <li className="text-primary-600">/</li>
                  <li className="text-neutral-600">{project.category}</li>
                </ol>
              </nav>

              {/* Category badge */}
              <Badge variant="primary" size="md" className="mb-4">
                {project.category}
              </Badge>

              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-neutral-800 tracking-tight mb-4">
                {project.title}
              </h1>

              <p className="text-neutral-600 text-lg lg:text-xl leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-sm font-sans">
                <div className="flex items-center text-neutral-600">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {project.location}
                </div>
                <div className="flex items-center text-neutral-600">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Completed {project.completionYear}
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-neutral-200">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {project.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-primary-500 font-serif text-4xl lg:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-500 text-sm font-sans uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Challenge & Solution */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-3xl font-bold text-neutral-800 mb-6">
                The Challenge
              </h2>
              <p className="text-neutral-600 text-body-lg leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-neutral-800 mb-6">
                Our Solution
              </h2>
              <p className="text-neutral-600 text-body-lg leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Outcomes */}
      <section className="py-24 lg:py-32 bg-white border-y border-neutral-200">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-neutral-800 mb-8 text-center">
              Project Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-4 p-6 rounded-xl bg-neutral-100/40 border border-neutral-200">
                  <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-neutral-600 font-sans leading-relaxed">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonial */}
      {project.testimonial && (
        <section className="py-24 lg:py-32 bg-neutral-50">
          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <svg className="w-12 h-12 text-primary-500/40 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="font-serif text-2xl lg:text-3xl text-neutral-800 mb-8 leading-relaxed">
                {project.testimonial.quote}
              </blockquote>
              <div className="text-neutral-600 font-sans font-medium">
                {project.testimonial.author}
              </div>
              <div className="text-primary-500 text-sm font-sans">
                {project.testimonial.role}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Services */}
      <section className="py-16 bg-white border-y border-neutral-200">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-primary-500 text-sm font-sans uppercase tracking-wider">Services Provided:</span>
            {project.services.map((service, index) => (
              <Badge key={index} variant="subtle" size="md">
                {service}
              </Badge>
            ))}
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-white border-y border-neutral-200">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/projects"
              className="flex items-center text-primary-500 hover:text-primary-500 transition-colors font-sans"
            >
              <svg className="mr-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to All Projects
            </Link>
            <Link
              href="/contact"
              className="flex items-center text-primary-500 hover:text-primary-500 transition-colors font-sans font-medium"
            >
              Discuss Your Project
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </Container>
      </section>

      <CTABlock
        title="Ready to Start Your Project?"
        description="Connect with our team to discuss how we can bring our expertise to your infrastructure needs."
        primaryCta="Speak with an Engineer"
        variant="centered"
      />
    </>
  )
}
