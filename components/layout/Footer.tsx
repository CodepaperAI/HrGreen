import Link from 'next/link'

const footerNavigation = {
  services: {
    title: 'Services',
    links: [
      { label: 'Civil Engineering', href: '/services/civil-engineering' },
      { label: 'Surveying', href: '/services/surveying' },
      { label: 'Land Development', href: '/services/land-development' },
      { label: 'Transportation', href: '/services/transportation' },
      { label: 'Water Resources', href: '/services/water-resources' },
    ],
  },
  markets: {
    title: 'Markets',
    links: [
      { label: 'Public Sector', href: '/markets/public-sector' },
      { label: 'Private Sector', href: '/markets/private-sector' },
      { label: 'Utilities', href: '/markets/utilities' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Locations', href: '/locations' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-neutral-800 relative overflow-hidden">
      {/* Premium gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      {/* Main Footer */}
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Brand Column */}
          <div className="max-w-md">
            <Link href="/" className="flex items-center gap-3.5 mb-8 group">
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
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                HR Green
              </span>
            </Link>
            <p className="text-neutral-300 text-[15px] mb-10 leading-relaxed">
              Engineering infrastructure solutions that shape communities and
              enable growth. Trusted since 1913 for civil engineering,
              surveying, and land development expertise.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mb-10">
              <a
                href="https://www.linkedin.com/company/hr-green-inc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-700/50 border border-neutral-600/50 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-primary-500 hover:border-primary-500 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/HRGreenInc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-700/50 border border-neutral-600/50 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-primary-500 hover:border-primary-500 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/user/HRGreenInc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-700/50 border border-neutral-600/50 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-primary-500 hover:border-primary-500 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-sans font-semibold rounded-xl bg-white text-neutral-800 hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Start a Conversation
                <svg className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-sans font-semibold rounded-xl bg-transparent border-2 border-neutral-600 text-neutral-300 hover:border-primary-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-300"
              >
                View Projects
              </Link>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            {Object.values(footerNavigation).map((section) => (
              <div key={section.title}>
                <h3 className="font-serif text-base font-semibold text-white mb-6 tracking-wide">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-neutral-400 hover:text-primary-400 transition-colors text-[14px] font-sans hover:pl-1 duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Strip - Premium */}
      <div className="border-t border-neutral-700/50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
              <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-neutral-700/30 border border-neutral-600/30">
                <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-white text-[13px] font-sans font-medium">Great Place to Work™</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-neutral-700/30 border border-neutral-600/30">
                <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <span className="text-white text-[13px] font-sans font-medium">ENR Top 500</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              <div className="text-center">
                <div className="text-primary-400 font-serif text-2xl lg:text-3xl font-bold tracking-tight">
                  1913
                </div>
                <div className="text-neutral-400 text-[11px] font-sans uppercase tracking-widest">
                  Founded
                </div>
              </div>
              <div className="w-px h-10 bg-neutral-600 hidden lg:block" />
              <div className="text-center">
                <div className="text-primary-400 font-serif text-2xl lg:text-3xl font-bold tracking-tight">
                  700+
                </div>
                <div className="text-neutral-400 text-[11px] font-sans uppercase tracking-widest">
                  Employees
                </div>
              </div>
              <div className="w-px h-10 bg-neutral-600 hidden lg:block" />
              <div className="text-center">
                <div className="text-primary-400 font-serif text-2xl lg:text-3xl font-bold tracking-tight">
                  10
                </div>
                <div className="text-neutral-400 text-[11px] font-sans uppercase tracking-widest">
                  States
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-700/50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 text-[13px] font-sans">
              © {new Date().getFullYear()} HR Green, Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link
                href="/privacy"
                className="text-neutral-500 hover:text-neutral-300 text-[13px] font-sans transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-neutral-500 hover:text-neutral-300 text-[13px] font-sans transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
