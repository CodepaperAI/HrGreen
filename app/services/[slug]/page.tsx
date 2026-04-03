import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProjectCardGrid } from '@/components/sections/ProjectCard'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Accordion } from '@/components/ui'

interface ServicePageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services[params.slug]
  if (!service) {
    return { title: 'Service Not Found' }
  }
  return {
    title: service.title,
    description: service.description,
  }
}

const services: Record<string, {
  title: string
  tagline: string
  description: string
  shortDescription: string
  heroImage: string
  challenges: { title: string; description: string }[]
  solutions: { title: string; description: string }[]
  differentiators: { title: string; description: string }[]
  process: { step: string; title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  relatedProjects: { title: string; description: string; href: string; image: string; category: string; location: string }[]
}> = {
  'civil-engineering': {
    title: 'Civil Engineering',
    tagline: 'Multidisciplinary Expertise for Complex Infrastructure',
    description: 'Our civil engineering team delivers comprehensive solutions across transportation, water resources, and site development—combining technical excellence with practical constructibility.',
    shortDescription: 'Full-service civil engineering for infrastructure projects of all scales.',
    heroImage: '/images/transportation-highway.jpg',
    challenges: [
      { title: 'Aging Infrastructure', description: 'Modernizing decades-old systems while maintaining service continuity for communities.' },
      { title: 'Complex Regulations', description: 'Navigating environmental, safety, and compliance requirements across multiple jurisdictions.' },
      { title: 'Budget Constraints', description: 'Delivering high quality infrastructure within tight fiscal constraints.' },
      { title: 'Timeline Pressures', description: 'Meeting aggressive schedules without compromising quality or safety.' },
    ],
    solutions: [
      { title: 'Integrated Teams', description: 'Multidisciplinary engineers working collaboratively from concept through construction.' },
      { title: 'Advanced Technology', description: 'BIM, GIS, and simulation tools for precise design and clash detection.' },
      { title: 'Constructibility Focus', description: 'Designs optimized for efficient construction and long-term maintenance.' },
      { title: 'Proven Methods', description: 'Over 110 years of institutional knowledge applied to every project.' },
    ],
    differentiators: [
      { title: 'A Century of Experience', description: 'Unmatched depth of expertise built over more than a century.' },
      { title: 'Licensed Professionals', description: 'Professional engineers and surveyors authorized to practice across multiple jurisdictions.' },
      { title: 'Full-Service Capability', description: 'Everything from initial survey to construction administration under one roof.' },
      { title: 'Local Presence', description: 'Office locations provide on-the-ground expertise with national resources.' },
    ],
    process: [
      { step: '01', title: 'Discovery', description: 'We start by understanding your project goals, constraints, stakeholders, and success criteria through collaborative consultation.' },
      { step: '02', title: 'Design', description: 'Our team develops comprehensive engineering solutions using cutting-edge technology and proven methodologies tailored to your needs.' },
      { step: '03', title: 'Review', description: 'Rigorous quality assurance and value engineering optimize design quality and cost effectiveness.' },
      { step: '04', title: 'Delivery', description: 'Construction administration and support ensures successful project completion that meets all specifications.' },
    ],
    faqs: [
      { question: 'What types of civil engineering projects does HR Green handle?', answer: 'We handle a wide range of projects including roadways, highways, bridges, water treatment facilities, stormwater systems, site development, and more. Our multidisciplinary teams address complex challenges across transportation, water resources, and land development sectors.' },
      { question: 'Do you provide construction administration services?', answer: 'Yes, we offer comprehensive construction administration, inspection, and observation. Our team oversees execution to ensure construction matches design intent, quality standards, and specifications.' },
      { question: 'What areas do you serve?', answer: 'With 15+ office locations, we serve clients throughout the Midwest and beyond. Contact us to discuss your specific location requirements.' },
      { question: 'How do you handle project budgets?', answer: 'We employ value engineering and constructibility review to optimize designs for cost efficiency. Our teams provide detailed estimates throughout design and flag cost impacts as conditions change.' },
    ],
    relatedProjects: [
      { title: 'Interstate 74 Highway Expansion', description: '12 miles of new lanes improving safety for 50,000+ commuters.', href: '/projects/interstate-74-expansion', image: '/images/highway-road.jpg', category: 'Transportation', location: 'Illinois' },
      { title: 'Metro Transit Hub', description: 'Modern transit center integrating multiple transportation modes.', href: '/projects/metro-transit-hub', image: '/images/transportation-highway.jpg', category: 'Transportation', location: 'Wisconsin' },
    ],
  },
  'surveying': {
    title: 'Surveying',
    tagline: 'Precision Measurement for Every Project',
    description: 'Professional land surveying services from boundary determination to construction staking—delivering the accurate data that forms the foundation of every successful project.',
    shortDescription: 'Precision surveying services for accurate land measurement.',
    heroImage: '/images/surveying-engineering.jpg',
    challenges: [
      { title: 'Boundary Disputes', description: 'Resolving property line questions with accurate, defensible documentation.' },
      { title: 'Difficult Terrain', description: 'Measuring challenging landscapes using advanced technology and proven techniques.' },
      { title: 'Regulatory Requirements', description: 'Meeting local, state, and federal documentation standards.' },
      { title: 'Construction Accuracy', description: 'Ensuring precise staking for successful project execution.' },
    ],
    solutions: [
      { title: 'GPS/GNSS Technology', description: 'Satellite positioning for centimeter-level accuracy across all conditions.' },
      { title: '3D Laser Scanning', description: 'Rapid data capture for complex sites and structures.' },
      { title: 'Drone Mapping', description: 'Aerial surveys for large areas and difficult access terrain.' },
      { title: 'GIS Integration', description: 'Seamless data integration with design and management systems.' },
    ],
    differentiators: [
      { title: 'Licensed Surveyors', description: 'Professionals authorized in multiple states with decades of experience.' },
      { title: 'Latest Technology', description: 'Investment in advanced equipment and software for superior results.' },
      { title: 'Rapid Turnaround', description: 'Efficient processes deliver results faster without sacrificing accuracy.' },
      { title: 'Complete Documentation', description: 'Thorough records that stand up to legal scrutiny.' },
    ],
    process: [
      { step: '01', title: 'Research', description: 'Thorough title search and historical record review establishes context.' },
      { step: '02', title: 'Field Survey', description: 'Precise measurement using GPS, robotics, and other modern equipment.' },
      { step: '03', title: 'Analysis', description: 'Careful calculation and boundary determination based on evidence.' },
      { step: '04', title: 'Documentation', description: 'Comprehensive plat and description preparation meeting all standards.' },
    ],
    faqs: [
      { question: 'What survey types do you offer?', answer: 'We offer boundary surveys, topographic surveys, construction staking, ALTA/NSPS surveys, mortgage surveys, subdivision plats, and more. Contact us to discuss your specific needs.' },
      { question: 'How long does a survey take?', answer: 'Timelines vary based on project size, terrain, and research complexity. We provide estimates during initial consultation based on your specific project.' },
      { question: 'Do you provide drone surveying?', answer: 'Yes, we utilize drone technology for aerial mapping and topographic surveys where appropriate, providing efficient data collection for large or challenging terrain.' },
      { question: 'What equipment do you use?', answer: 'We use GPS/GNSS, robotic total stations, 3D laser scanners, and drones—always selecting the right tool for each project\'s requirements.' },
    ],
    relatedProjects: [
      { title: 'Greenfield Commerce Park', description: '500-acre development with full infrastructure design.', href: '/projects/greenfield-commerce-park', image: '/images/land-development.jpg', category: 'Land Development', location: 'Minnesota' },
      { title: 'Summit Peak Residential', description: 'Master-planned residential community surveying.', href: '/projects/summit-peak-residential', image: '/images/residential-building.jpg', category: 'Land Development', location: 'Colorado' },
    ],
  },
  'land-development': {
    title: 'Land Development',
    tagline: 'From Raw Land to Shovel-Ready Sites',
    description: 'Comprehensive land development services guiding projects from initial concept through construction—delivering fully entitled, improved sites ready for building.',
    shortDescription: 'Complete land development from concept to construction.',
    heroImage: '/images/land-development.jpg',
    challenges: [
      { title: 'Entitlement Complexity', description: 'Navigating zoning, permitting, and regulatory approvals across multiple jurisdictions.' },
      { title: 'Infrastructure Coordination', description: 'Aligning utilities, roads, and drainage with municipal standards and development timelines.' },
      { title: 'Environmental Compliance', description: 'Meeting environmental regulations while maximizing development potential.' },
      { title: 'Cost Management', description: 'Balancing infrastructure quality with development economics and market realities.' },
    ],
    solutions: [
      { title: 'Entitlement Expertise', description: 'Experienced in municipal zoning, variance requests, and development agreements.' },
      { title: 'Utility Coordination', description: 'Seamless coordination with utility providers for water, sewer, gas, and power.' },
      { title: 'Stormwater Design', description: 'Innovative stormwater management that meets regulations and protects downstream properties.' },
      { title: 'Phased Development', description: 'Flexible phasing strategies that align infrastructure with market absorption.' },
    ],
    differentiators: [
      { title: 'Full-Service Capability', description: 'Survey, engineering, and construction administration under one roof.' },
      { title: 'Regulatory Relationships', description: 'Long-standing relationships with municipal review authorities expedite approvals.' },
      { title: 'Constructibility Knowledge', description: 'Infrastructure designed with construction methods and costs in mind.' },
      { title: 'Proven Track Record', description: 'Hundreds of successful developments delivered across the Midwest.' },
    ],
    process: [
      { step: '01', title: 'Feasibility', description: 'Site analysis, zoning review, and preliminary engineering to assess development potential.' },
      { step: '02', title: 'Entitlement', description: 'Working through zoning, platting, and permit approvals with municipal partners.' },
      { step: '03', title: 'Design', description: 'Comprehensive engineering design for all site improvements and utility systems.' },
      { step: '04', title: 'Construction', description: 'Construction administration ensuring quality installation and timely completion.' },
    ],
    faqs: [
      { question: 'What types of land development projects do you handle?', answer: 'We handle commercial, industrial, residential, and mixed-use developments—from small infill projects to large-scale planned communities.' },
      { question: 'Do you help with zoning and entitlements?', answer: 'Yes, we assist with rezoning applications, variance requests, preliminary plats, and final plat preparation.' },
      { question: 'How long does typical land development take?', answer: 'Timelines vary significantly based on project size, complexity, and municipal review processes. We provide detailed schedules during feasibility analysis.' },
      { question: 'Do you provide construction services?', answer: 'We provide full construction administration and observation services but are not a contractor. We oversee construction to ensure design compliance.' },
    ],
    relatedProjects: [
      { title: 'Greenfield Commerce Park', description: '500-acre mixed-use development with full infrastructure.', href: '/projects/greenfield-commerce-park', image: '/images/land-development.jpg', category: 'Land Development', location: 'Minnesota' },
      { title: 'Summit Peak Residential', description: 'Master-planned residential community.', href: '/projects/summit-peak-residential', image: '/images/residential-building.jpg', category: 'Land Development', location: 'Colorado' },
    ],
  },
  'transportation': {
    title: 'Transportation',
    tagline: 'Moving People and Goods Efficiently',
    description: 'Comprehensive transportation engineering including roadways, highways, bridges, and multimodal facilities designed for safety, efficiency, and long-term durability.',
    shortDescription: 'Roadway, highway, and transportation infrastructure design.',
    heroImage: '/images/transportation-highway.jpg',
    challenges: [
      { title: 'Traffic Growth', description: 'Accommodating increasing traffic volumes while minimizing disruption during construction.' },
      { title: 'Safety Requirements', description: 'Meeting modern safety standards for roadway geometry, signage, and lighting.' },
      { title: 'Funding Constraints', description: 'Delivering optimal solutions within limited transportation budgets.' },
      { title: 'Environmental Impact', description: 'Minimizing environmental footprint while meeting transportation needs.' },
    ],
    solutions: [
      { title: 'Traffic Analysis', description: 'Comprehensive traffic studies to inform design decisions and capacity improvements.' },
      { title: 'Context-Sensitive Design', description: 'Solutions tailored to community context, whether urban, suburban, or rural.' },
      { title: 'Multimodal Integration', description: 'Accommodating vehicles, bicycles, pedestrians, and transit in cohesive designs.' },
      { title: 'Lifecycle Cost Analysis', description: 'Designing for long-term durability and cost-effective maintenance.' },
    ],
    differentiators: [
      { title: 'MDT Experience', description: 'Extensive experience with municipal and state department of transportation requirements.' },
      { title: 'Complete Services', description: 'From feasibility studies through construction administration—full project lifecycle support.' },
      { title: 'Innovation Leader', description: 'Early adopters of new materials, methods, and design technologies.' },
      { title: 'Safety Focus', description: 'Proven track record of improving safety outcomes on every project.' },
    ],
    process: [
      { step: '01', title: 'Study', description: 'Traffic analysis, environmental review, and preliminary alignment selection.' },
      { step: '02', title: 'Design', description: 'Comprehensive roadway design including geometry, drainage, and structural elements.' },
      { step: '03', title: 'Review', description: 'Quality assurance review meeting all regulatory and client standards.' },
      { step: '04', title: 'Support', description: 'Construction administration, inspection, and final acceptance documentation.' },
    ],
    faqs: [
      { question: 'What transportation projects do you handle?', answer: 'We handle roadways, highways, bridges, intersections, roundabouts, signalization, sidewalks, bike paths, and transit facilities.' },
      { question: 'Do you provide traffic studies?', answer: 'Yes, we conduct traffic impact studies, signal warrant analyses, safety assessments, and transportation planning.' },
      { question: 'Can you handle federal-aid projects?', answer: 'Yes, we are experienced with FHWA requirements, NEPA documentation, and federal-aid project delivery procedures.' },
      { question: 'Do you work on bridge projects?', answer: 'Yes, our team includes structural engineers experienced in bridge design and rehabilitation.' },
    ],
    relatedProjects: [
      { title: 'Interstate 74 Highway Expansion', description: '12 miles of new lanes improving safety for commuters.', href: '/projects/interstate-74-expansion', image: '/images/highway-road.jpg', category: 'Transportation', location: 'Illinois' },
      { title: 'Metro Transit Hub', description: 'Modern transit center integrating transportation modes.', href: '/projects/metro-transit-hub', image: '/images/transportation-highway.jpg', category: 'Transportation', location: 'Wisconsin' },
    ],
  },
  'water-resources': {
    title: 'Water Resources',
    tagline: 'Protecting Water Quality and Community Safety',
    description: 'Expert water resources engineering for water treatment, distribution, stormwater management, and flood control—ensuring communities have clean, reliable water.',
    shortDescription: 'Water treatment, distribution, and stormwater engineering.',
    heroImage: '/images/water-facility.jpg',
    challenges: [
      { title: 'Regulatory Compliance', description: 'Meeting increasingly stringent EPA and state water quality standards.' },
      { title: 'Aging Infrastructure', description: 'Rehabilitating and upgrading aging water systems while maintaining service.' },
      { title: 'Growth Demands', description: 'Expanding capacity to serve growing communities cost-effectively.' },
      { title: 'Climate Resilience', description: 'Designing systems that withstand floods, droughts, and changing conditions.' },
    ],
    solutions: [
      { title: 'Treatment Design', description: 'Water and wastewater treatment facility design with modern technologies.' },
      { title: 'Distribution Systems', description: 'Water main design, storage facilities, and pump stations for reliable service.' },
      { title: 'Stormwater Management', description: 'Comprehensive stormwater BMP design for quality and quantity control.' },
      { title: 'Flood Control', description: 'Levees, channels, and detention facilities protecting communities from flooding.' },
    ],
    differentiators: [
      { title: 'Treatment Expertise', description: 'Deep experience with conventional and advanced water treatment technologies.' },
      { title: 'Regulatory Knowledge', description: 'Up-to-date expertise in EPA, state, and local water regulations.' },
      { title: 'Sustainability Focus', description: 'Designing for energy efficiency and environmental protection.' },
      { title: 'Operations Background', description: 'Engineers with hands-on operations experience inform practical designs.' },
    ],
    process: [
      { step: '01', title: 'Assessment', description: 'Evaluating existing systems, regulatory requirements, and future demands.' },
      { step: '02', title: 'Alternatives', description: 'Developing and evaluating design alternatives for optimal solutions.' },
      { step: '03', title: 'Design', description: 'Detailed engineering design for treatment, distribution, and storage.' },
      { step: '04', title: 'Commissioning', description: 'Construction support, startup assistance, and operator training.' },
    ],
    faqs: [
      { question: 'What water resources services do you offer?', answer: 'We offer water treatment, water distribution, wastewater treatment, stormwater management, and flood control services.' },
      { question: 'Can you help with water treatment plant upgrades?', answer: 'Yes, we have extensive experience evaluating and upgrading existing facilities to meet current standards.' },
      { question: 'Do you provide stormwater design?', answer: 'Yes, we provide comprehensive stormwater management including BMP design, detention, and MS4 permit compliance.' },
      { question: 'Can you assist with grant applications?', answer: 'Yes, we help identify funding opportunities and prepare documentation for water infrastructure grants.' },
    ],
    relatedProjects: [
      { title: 'Riverside Water Treatment Facility', description: 'Modern facility serving 200,000 residents.', href: '/projects/riverside-water-facility', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Iowa' },
      { title: 'Regional Wastewater Upgrade', description: 'Major expansion meeting regional demands.', href: '/projects/regional-wastewater-upgrade', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Nebraska' },
    ],
  },
  'construction': {
    title: 'Construction Services',
    tagline: 'Quality Oversight from Start to Finish',
    description: 'Construction administration, inspection, and observation services ensuring your project is built correctly, on time, and within budget.',
    shortDescription: 'Construction administration and quality oversight services.',
    heroImage: '/images/land-development.jpg',
    challenges: [
      { title: 'Quality Assurance', description: 'Ensuring construction matches design intent and specifications.' },
      { title: 'Schedule Management', description: 'Keeping projects on schedule despite unforeseen conditions.' },
      { title: 'Budget Control', description: 'Managing costs and change orders effectively throughout construction.' },
      { title: 'Communication', description: 'Coordinating between owners, contractors, designers, and regulators.' },
    ],
    solutions: [
      { title: 'Full-Time Inspection', description: 'Experienced inspectors providing continuous construction oversight.' },
      { title: 'Progress Monitoring', description: 'Regular updates on schedule, budget, and quality status.' },
      { title: 'Change Management', description: 'Thorough evaluation and documentation of change orders.' },
      { title: 'Closeout Services', description: 'Comprehensive final inspection and documentation for project acceptance.' },
    ],
    differentiators: [
      { title: 'Design Understanding', description: 'Our engineers understand design intent because they helped create it.' },
      { title: 'Practical Experience', description: 'Decades of construction experience informs our observation approach.' },
      { title: 'Clear Communication', description: 'Proactive reporting keeps all stakeholders informed throughout construction.' },
      { title: 'Quality Focus', description: 'Unwavering commitment to quality and compliance on every project.' },
    ],
    process: [
      { step: '01', title: 'Preconstruction', description: 'Reviewing plans, specifications, and contractor qualifications.' },
      { step: '02', title: 'Mobilization', description: 'Establishing observation protocols and communication procedures.' },
      { step: '03', title: 'Construction', description: 'Continuous inspection, testing coordination, and progress documentation.' },
      { step: '04', title: 'Closeout', description: 'Final inspection, punch list development, and project acceptance.' },
    ],
    faqs: [
      { question: 'What construction services do you provide?', answer: 'We provide full-time inspection, testing coordination, progress monitoring, change order evaluation, and construction administration.' },
      { question: 'Do you provide materials testing?', answer: 'We coordinate with qualified testing laboratories for concrete, soil, and asphalt testing as required by specifications.' },
      { question: 'Can you handle large projects?', answer: 'Yes, we have teams experienced with projects ranging from $1 million to over $100 million.' },
      { question: 'Do you provide staking verification?', answer: 'Yes, we verify construction stakes and can resolve discrepancies between design and field conditions.' },
    ],
    relatedProjects: [
      { title: 'Interstate 74 Highway Expansion', description: '12 miles of new lanes with full construction oversight.', href: '/projects/interstate-74-expansion', image: '/images/highway-road.jpg', category: 'Transportation', location: 'Illinois' },
      { title: 'Riverside Water Treatment Facility', description: 'Modern facility with construction administration.', href: '/projects/riverside-water-facility', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Iowa' },
    ],
  },
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services[params.slug]

  if (!service) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-neutral-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-neutral-50 to-primary-50" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(to right, #5d9741 1px, transparent 1px), linear-gradient(to bottom, #5d9741 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>

        <div className="relative z-10 w-full pt-24 lg:pt-28 pb-24 lg:pb-32">
          <Container>
            <div className="max-w-3xl">
              {/* Breadcrumb */}
              <nav className="mb-6">
                <ol className="flex items-center gap-2 text-sm font-sans">
                  <li><Link href="/services" className="text-primary-500 hover:text-primary-600 transition-colors">Services</Link></li>
                  <li className="text-neutral-400">/</li>
                  <li className="text-neutral-600">{service.title}</li>
                </ol>
              </nav>

              {/* Tagline */}
              <p className="text-primary-500 text-sm font-sans font-medium uppercase tracking-wider mb-4">
                {service.tagline}
              </p>

              {/* Title */}
              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-neutral-800 tracking-tight mb-6">
                {service.title}
              </h1>

              {/* Description */}
              <p className="text-neutral-600 text-lg lg:text-xl leading-relaxed mb-10">
                {service.description}
              </p>

              {/* CTAs with variation */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all w-fit"
                >
                  Start a Conversation
                </Link>
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-all w-fit"
                >
                  See Related Projects
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Challenges */}
            <div>
              <div className="mb-8">
                <Heading as="h2" size="display-xl" className="mb-4">
                  Challenges We Solve
                </Heading>
                <p className="text-neutral-600 text-body-base">
                  Every infrastructure project faces unique obstacles. Our experience helps anticipate and address them.
                </p>
              </div>
              <div className="space-y-6">
                {service.challenges.map((challenge, index) => (
                  <div key={index} className="p-6 rounded-xl bg-neutral-50 border border-neutral-200">
                    <h3 className="font-serif text-lg font-semibold text-neutral-800 mb-2">
                      {challenge.title}
                    </h3>
                    <p className="text-neutral-600 text-sm font-sans leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <div className="mb-8">
                <Heading as="h2" size="display-xl" className="mb-4">
                  Our Approach
                </Heading>
                <p className="text-neutral-600 text-body-base">
                  We bring proven methodologies and advanced technology to deliver results that exceed expectations.
                </p>
              </div>
              <div className="space-y-6">
                {service.solutions.map((solution, index) => (
                  <div key={index} className="p-6 rounded-xl bg-primary-50 border border-primary-100">
                    <h3 className="font-serif text-lg font-semibold text-primary-600 mb-2">
                      {solution.title}
                    </h3>
                    <p className="text-neutral-600 text-sm font-sans leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Differentiators with Mid-page CTA */}
      <section className="py-24 lg:py-32 bg-neutral-50 border-y border-neutral-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Heading as="h2" size="display-3xl" className="mb-4">
              Why Clients Choose HR Green
            </Heading>
            <p className="text-neutral-600 text-body-lg">
              What sets us apart from other civil engineering firms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.differentiators.map((item, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-white border border-neutral-200 shadow-soft">
                <div className="text-primary-500 font-serif text-4xl font-bold mb-3">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-lg font-semibold text-neutral-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-neutral-600 text-sm font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mid-page CTA */}
          <div className="mt-16 p-8 rounded-2xl bg-white border border-neutral-200 shadow-soft text-center">
            <h3 className="font-serif text-2xl font-bold text-neutral-800 mb-3">
              Have Questions About {service.title}?
            </h3>
            <p className="text-neutral-600 font-sans mb-6 max-w-lg mx-auto">
              Our team can answer your questions and help you determine the right approach for your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all"
            >
              Request a Consultation
            </Link>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Heading as="h2" size="display-3xl" className="mb-4">
              Our Process
            </Heading>
            <p className="text-neutral-600 text-body-lg">
              A structured approach refined over 110+ years of project delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-neutral-300 font-serif text-7xl font-bold absolute -top-4 -left-2">
                  {item.step}
                </div>
                <div className="relative pt-12">
                  <h3 className="font-serif text-xl font-semibold text-neutral-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 text-sm font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="py-24 lg:py-32 bg-neutral-50 border-y border-neutral-200">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Heading as="h2" size="display-3xl" className="mb-4">
                Frequently Asked Questions
              </Heading>
            </div>
            <Accordion items={service.faqs} />
          </div>
        </Container>
      </section>

      {/* Related Projects */}
      <section id="projects" className="py-24 lg:py-32 bg-white">
        <Container>
          <ProjectCardGrid
            title="Related Projects"
            subtitle="See our expertise in action across these representative projects."
            viewAllHref="/projects"
            projects={service.relatedProjects}
          />
        </Container>
      </section>

      {/* CTA */}
      <CTABlock
        title={`Ready to Start Your ${service.title} Project?`}
        description="Our team is ready to help you plan and deliver infrastructure that meets your needs."
        primaryCta="Talk to an Engineer"
        variant="centered"
      />
    </>
  )
}
