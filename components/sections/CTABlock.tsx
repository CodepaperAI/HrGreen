import { Container } from '@/components/ui/Container'
import { Heading } from '@/components/ui/Heading'
import Link from 'next/link'

interface CTABlockProps {
  title?: string
  description?: string
  primaryCta?: string
  primaryCtaHref?: string
  secondaryCta?: string
  secondaryCtaHref?: string
  variant?: 'default' | 'centered' | 'dark'
}

export function CTABlock({
  title,
  description,
  primaryCta,
  primaryCtaHref = '/contact',
  secondaryCta,
  secondaryCtaHref = '/projects',
  variant = 'default',
}: CTABlockProps) {
  const backgrounds = {
    default: 'bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900',
    centered: 'bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900',
    dark: 'bg-neutral-900',
  }

  const primaryButtonClasses = 'group relative inline-flex items-center justify-center px-10 py-5 text-[15px] font-sans font-semibold rounded-xl bg-white text-neutral-800 hover:bg-neutral-50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300'
  const secondaryButtonClasses = 'group relative inline-flex items-center justify-center px-10 py-5 text-[15px] font-sans font-semibold rounded-xl bg-transparent border-2 border-neutral-500 text-white hover:border-primary-400 hover:bg-primary-500/10 transition-all duration-300'

  return (
    <section className={`relative py-28 lg:py-36 overflow-hidden ${backgrounds[variant]}`}>
      {/* Premium gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-primary-500/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <Container className="relative">
        <div className={`
          ${variant === 'centered' ? 'text-center max-w-3xl mx-auto' : ''}
        `}>
          {title && (
            <Heading
              as="h2"
              size={variant === 'centered' ? 'display-4xl' : 'display-3xl'}
              className="mb-6 text-white"
            >
              {title}
            </Heading>
          )}

          {description && (
            <p className={`
              ${variant === 'centered' ? 'text-neutral-300 text-body-lg max-w-2xl mx-auto mb-12' : 'text-neutral-300 text-body-lg mb-12 max-w-2xl'}
            `}>
              {description}
            </p>
          )}

          <div className={`flex flex-col sm:flex-row gap-5 ${variant === 'centered' ? 'justify-center' : ''}`}>
            {primaryCta && (
              <Link href={primaryCtaHref} className={primaryButtonClasses}>
                {primaryCta}
                <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCtaHref} className={secondaryButtonClasses}>
                {secondaryCta}
                <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
