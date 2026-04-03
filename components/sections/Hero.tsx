'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Heading, Subheading } from '@/components/ui/Heading'
import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  badge?: string
  title: string
  subtitle?: string
  description?: string
  primaryCta?: {
    text: string
    href: string
  }
  secondaryCta?: {
    text: string
    href: string
  }
  image?: string
  variant?: 'default' | 'centered' | 'split'
}

export function Hero({
  badge,
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  image,
  variant = 'default',
}: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const primaryButtonClasses = 'inline-flex items-center justify-center px-8 py-4 text-lg font-sans font-semibold rounded-xl bg-primary-500 text-white hover:bg-primary-400 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300'
  const secondaryButtonClasses = 'inline-flex items-center justify-center px-8 py-4 text-lg font-sans font-semibold rounded-xl bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white hover:text-neutral-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300'
  const primaryButtonClassesLg = 'inline-flex items-center justify-center px-6 py-3 text-base font-sans font-semibold rounded-xl bg-primary-500 text-white hover:bg-primary-400 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300'
  const secondaryButtonClassesLg = 'inline-flex items-center justify-center px-6 py-3 text-base font-sans font-semibold rounded-xl bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white hover:text-neutral-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300'

  if (variant === 'centered') {
    return (
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-neutral-900">
        {/* Background Image */}
        {image && (
          <div className="absolute inset-0 z-0">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 via-neutral-900/75 to-neutral-900/60" />
          </div>
        )}

        <Container className="relative z-10 pt-28 pb-32 lg:pt-36 lg:pb-40">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {badge && (
              <motion.div variants={itemVariants} className="mb-6">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-500/20 backdrop-blur-sm text-primary-300 text-sm font-sans font-medium border border-primary-400/30">
                  {badge}
                </span>
              </motion.div>
            )}

            <motion.div variants={itemVariants}>
              <Heading as="h1" size="display-5xl" className="mb-6 text-white">
                {title}
              </Heading>
            </motion.div>

            {subtitle && (
              <motion.div variants={itemVariants}>
                <Subheading size="body-lg" className="max-w-2xl mx-auto mb-8 text-neutral-300">
                  {subtitle}
                </Subheading>
              </motion.div>
            )}

            {description && (
              <motion.p
                variants={itemVariants}
                className="text-neutral-400 text-body-lg max-w-2xl mx-auto mb-10"
              >
                {description}
              </motion.p>
            )}

            {(primaryCta || secondaryCta) && (
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                {primaryCta && (
                  <Link href={primaryCta.href} className={primaryButtonClasses}>
                    {primaryCta.text}
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className={secondaryButtonClasses}>
                    {secondaryCta.text}
                  </Link>
                )}
              </motion.div>
            )}
          </motion.div>
        </Container>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border border-white/30 flex items-start justify-center p-2 hover:border-primary-400/50 transition-colors">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-primary-400"
            />
          </div>
        </motion.div>
      </section>
    )
  }

  if (variant === 'split') {
    return (
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-neutral-900">
        {/* Background */}
        {image && (
          <div className="absolute inset-0 z-0">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/95 via-neutral-900/70 to-neutral-900/40" />
          </div>
        )}

        <Container className="relative z-10 pt-24 lg:pt-28 pb-24 lg:pb-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {badge && (
              <motion.div variants={itemVariants} className="mb-6">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-500/20 backdrop-blur-sm text-primary-300 text-sm font-sans font-medium border border-primary-400/30">
                  {badge}
                </span>
              </motion.div>
            )}

            <motion.div variants={itemVariants}>
              <Heading as="h1" size="display-4xl" className="mb-6 text-white">
                {title}
              </Heading>
            </motion.div>

            {subtitle && (
              <motion.div variants={itemVariants}>
                <Subheading size="body-lg" className="mb-8 text-neutral-300">
                  {subtitle}
                </Subheading>
              </motion.div>
            )}

            {(primaryCta || secondaryCta) && (
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                {primaryCta && (
                  <Link href={primaryCta.href} className={primaryButtonClassesLg}>
                    {primaryCta.text}
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className={secondaryButtonClassesLg}>
                    {secondaryCta.text}
                  </Link>
                )}
              </motion.div>
            )}
          </motion.div>
        </Container>
      </section>
    )
  }

  // Default variant
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-neutral-900">
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 via-neutral-900/75 to-neutral-900/60" />
        </div>
      )}

      <Container className="relative z-10 pt-28 pb-32 lg:pt-36 lg:pb-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {badge && (
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-500/20 backdrop-blur-sm text-primary-300 text-sm font-sans font-medium border border-primary-400/30">
                {badge}
              </span>
            </motion.div>
          )}

          <motion.div variants={itemVariants}>
            <Heading as="h1" size="display-4xl" className="mb-6 text-white">
              {title}
            </Heading>
          </motion.div>

          {subtitle && (
            <motion.div variants={itemVariants}>
              <Subheading size="body-lg" className="mb-8 text-neutral-300">
                {subtitle}
              </Subheading>
            </motion.div>
          )}

          {description && (
            <motion.p
              variants={itemVariants}
              className="text-neutral-400 text-body-lg mb-10"
            >
              {description}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              {primaryCta && (
                <Link href={primaryCta.href} className={primaryButtonClasses}>
                  {primaryCta.text}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className={secondaryButtonClasses}>
                  {secondaryCta.text}
                </Link>
              )}
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  )
}
