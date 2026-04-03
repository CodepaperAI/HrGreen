'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const navigation = [
  { label: 'Services', href: '/services' },
  { label: 'Markets', href: '/markets' },
  { label: 'Projects', href: '/projects' },
  { label: 'Locations', href: '/locations' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
]

interface HeaderProps {
  transparent?: boolean
}

export function Header({ transparent = false }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // When transparent mode is enabled, show transparent header until scrolled
  const showTransparent = transparent && !isScrolled

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        showTransparent
          ? 'bg-neutral-900/40 backdrop-blur-md'
          : 'bg-white border-b border-neutral-200/80 shadow-elegant'
      )}
    >
      {/* Premium accent line - always visible but changes opacity */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500 to-transparent',
        showTransparent ? 'opacity-40' : 'opacity-100'
      )} />

      {/* Subtle bottom border in transparent mode */}
      {showTransparent && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      )}

      <nav className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="h-12 w-12 transition-transform duration-300 group-hover:scale-105"
            >
              <rect width="48" height="48" rx="10" fill="#5d9741" />
              <rect x="2" y="2" width="44" height="44" rx="8" fill="none" stroke="#5d9741" strokeWidth="2" strokeOpacity="0.3" />
              <path
                d="M14 34V14h6l8 12V14h6v20h-6l-8-12v12h-6z"
                fill="white"
              />
            </svg>
            <div className="flex flex-col">
              <span className={cn(
                'font-serif text-2xl lg:text-[1.7rem] font-bold tracking-tight leading-none transition-colors duration-300',
                showTransparent ? 'text-white' : 'text-neutral-800'
              )}>
                HR Green
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Enhanced */}
          <div className="hidden xl:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'px-5 py-2.5 text-[14px] font-sans font-medium transition-all duration-200 rounded-lg',
                  showTransparent
                    ? 'text-white/90 hover:text-white hover:bg-white/10'
                    : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50/70'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-4">
            <Link
              href="/contact"
              className={cn(
                'group relative inline-flex items-center justify-center px-8 py-4 text-[14px] font-sans font-semibold rounded-xl transition-all duration-300 shadow-lg hover:-translate-y-0.5',
                showTransparent
                  ? 'bg-primary-500 text-white hover:bg-primary-400 hover:shadow-primary-500/30'
                  : 'bg-neutral-800 text-white hover:bg-neutral-700 hover:shadow-neutral-800/25'
              )}
            >
              Start a Conversation
              <svg className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              'xl:hidden p-3 rounded-xl transition-all duration-200',
              showTransparent
                ? 'text-white hover:bg-white/10'
                : 'text-neutral-600 hover:text-primary-600 hover:bg-neutral-50'
            )}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden pb-6 animate-fade-in">
            <div className={cn(
              'border rounded-2xl p-5 shadow-xl backdrop-blur-lg',
              showTransparent
                ? 'bg-neutral-900/95 border-white/20'
                : 'bg-white/98 backdrop-blur-lg border-neutral-200/80'
            )}>
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'block px-5 py-3.5 text-[15px] font-sans font-medium rounded-lg transition-all duration-200',
                    showTransparent
                      ? 'text-white/90 hover:text-white hover:bg-white/10'
                      : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50/70'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className={cn(
                'pt-4 mt-4 transition-colors duration-300',
                showTransparent ? 'border-t border-white/20' : 'border-t border-neutral-200/80'
              )}>
                <Link
                  href="/contact"
                  className={cn(
                    'block w-full text-center px-6 py-4 text-[15px] font-sans font-semibold rounded-xl transition-all duration-200',
                    showTransparent
                      ? 'bg-primary-500 text-white hover:bg-primary-400'
                      : 'bg-neutral-800 text-white hover:bg-neutral-700'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Start a Conversation
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
