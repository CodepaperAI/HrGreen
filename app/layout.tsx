import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'HR Green | Engineering a Better Tomorrow',
    template: '%s | HR Green',
  },
  description:
    'HR Green is a leading civil engineering and surveying firm delivering infrastructure solutions across the nation since 1913. ENR-ranked, 700+ employees, multiple locations.',
  keywords: [
    'civil engineering',
    'surveying',
    'infrastructure',
    'land development',
    'transportation',
    'water resources',
    'B2B engineering',
  ],
  authors: [{ name: 'HR Green' }],
  creator: 'HR Green',
  metadataBase: new URL('https://www.hrgreen.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hrgreen.com',
    siteName: 'HR Green',
    title: 'HR Green | Engineering a Better Tomorrow',
    description:
      'HR Green is a leading civil engineering and surveying firm delivering infrastructure solutions across the nation since 1913.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HR Green | Engineering a Better Tomorrow',
    description:
      'HR Green is a leading civil engineering and surveying firm delivering infrastructure solutions across the nation since 1913.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HR Green',
  description: 'Leading civil engineering and surveying firm delivering infrastructure solutions since 1913.',
  url: 'https://www.hrgreen.com',
  logo: 'https://www.hrgreen.com/favicon.svg',
  foundingDate: '1913',
  numberOfEmployees: '700',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Moline',
    addressRegion: 'IL',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-309-555-0100',
    contactType: 'customer service',
    availableLanguage: 'English',
  },
  sameAs: [],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
