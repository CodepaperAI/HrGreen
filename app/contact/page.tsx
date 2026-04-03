'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Hero } from '@/components/sections/Hero'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading } from '@/components/ui'

const offices = [
  { name: 'Moline, IL (HQ)', address: '1500 River Drive, Suite 200', phone: '(309) 555-0100', email: 'info@hrgreen.com' },
  { name: 'Des Moines, IA', address: '4000 Westown Parkway, Suite 100', phone: '(515) 555-0200', email: 'desmoines@hrgreen.com' },
  { name: 'Minneapolis, MN', address: '5550 Industrial Boulevard NE', phone: '(612) 555-0300', email: 'minneapolis@hrgreen.com' },
]

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission - in production, this would send to an API or HubSpot
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <>
      <Hero
        title="Start a Conversation"
        subtitle="Let's Discuss Your Project"
        description="Ready to bring HR Green's expertise to your infrastructure project? Our team will respond within one business day."
        primaryCta={{ text: 'Call Us Directly', href: 'tel:+13095550100' }}
        secondaryCta={{ text: 'View Our Locations', href: '/locations' }}
        image="/images/modern-office2.jpg"
      />

      {/* Contact Form */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <Heading as="h2" size="display-xl" className="mb-6">
                Get in Touch
              </Heading>
              <Subheading size="body-lg" className="mb-8">
                Complete the form below and our team will respond within one business day.
              </Subheading>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant">
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <Heading as="h3" size="display-lg" className="mb-4">
                      Thank You!
                    </Heading>
                    <p className="text-neutral-600 font-sans mb-6 max-w-md mx-auto">
                      We've received your message and will be in touch within one business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-primary-500 hover:text-primary-600 font-sans font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="(555) 555-5555"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Your company"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="service" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-white"
                    >
                      <option value="">Select a service</option>
                      <option value="civil-engineering">Civil Engineering</option>
                      <option value="surveying">Surveying</option>
                      <option value="land-development">Land Development</option>
                      <option value="transportation">Transportation</option>
                      <option value="water-resources">Water Resources</option>
                      <option value="construction">Construction Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-sans font-medium text-neutral-700 mb-2">
                      Project Description *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 font-sans text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>

                  <p className="text-neutral-500 text-xs font-sans text-center mt-4">
                    By submitting this form, you agree to be contacted by HR Green regarding your inquiry.
                  </p>
                </form>
              )}
            </div>

            {/* Office Info */}
            <div>
              <Heading as="h2" size="display-xl" className="mb-6">
                Our Offices
              </Heading>
              <Subheading size="body-lg" className="mb-8">
                With locations across the nation, we&apos;re positioned to serve your project wherever you are.
              </Subheading>

              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:-translate-y-0.5 transition-all duration-500">
                    <Heading as="h3" size="display-lg" className="mb-4">
                      {office.name}
                    </Heading>
                    <div className="space-y-3 text-neutral-600 font-sans">
                      <p className="flex items-start">
                        <svg className="w-5 h-5 mr-3 mt-0.5 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {office.address}
                      </p>
                      <p className="flex items-center">
                        <svg className="w-5 h-5 mr-3 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <a href={`tel:${office.phone.replace(/\D/g, '')}`} className="hover:text-primary-500 transition-colors">
                          {office.phone}
                        </a>
                      </p>
                      <p className="flex items-center">
                        <svg className="w-5 h-5 mr-3 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href={`mailto:${office.email}`} className="hover:text-primary-500 transition-colors">
                          {office.email}
                        </a>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-white border border-primary-200/50 shadow-elegant">
                <div className="flex items-center gap-3 mb-3">
                  <svg className="w-6 h-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-neutral-700 font-sans font-medium">Business Hours</span>
                </div>
                <p className="text-neutral-600 font-sans text-sm">
                  Monday - Friday: 8:00 AM - 5:00 PM<br />
                  Saturday - Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
