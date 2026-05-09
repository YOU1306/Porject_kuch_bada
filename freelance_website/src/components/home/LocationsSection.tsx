'use client'

import { useState } from 'react'
import { MapPin, Clock, ExternalLink } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

export function LocationsSection() {
  const [waitlistForm, setWaitlistForm] = useState({ firstName: '', email: '' })
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(waitlistForm),
      })
      setWaitlistSubmitted(true)
    } catch {
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionWrapper className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">Our Locations</h2>
          <p className="text-muted text-lg">
            Conveniently located in Western Sydney to serve Penrith and surrounding suburbs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cranebrook - Active */}
          <div className="bg-light-bg rounded-xl p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-accent">Now Open</span>
            </div>
            <h3 className="text-xl font-bold text-dark mb-3">Cranebrook Clinic</h3>
            <div className="space-y-3 mb-6">
              <div className="flex gap-2 text-sm text-muted">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                <span>111 Andrews Rd (inside SnapFitness),<br />Cranebrook NSW 2749</span>
              </div>
              <div className="flex gap-2 text-sm text-muted">
                <Clock className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                <span>Mon–Fri 7am–7pm · Sat 8am–1pm</span>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-lg overflow-hidden mb-4 aspect-video bg-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.0!2d150.7061868!3d-33.7307951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129a54c8c7b8b7%3A0x0!2s111+Andrews+Rd%2C+Cranebrook+NSW+2749!5e0!3m2!1sen!2sau!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cranebrook Clinic Location"
              />
            </div>
            <a
              href="https://www.google.com/maps/place/8+9%2F111+Andrews+Rd,+Cranebrook+NSW+2749"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Get Directions
            </a>
          </div>

          {/* Kingswood - Coming Soon */}
          <div className="bg-light-bg rounded-xl p-6 border border-gray-100 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-0" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-warm animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-warm">Opening Soon</span>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Nepean Health Hub</h3>
              <div className="space-y-3 mb-6">
                <div className="flex gap-2 text-sm text-muted">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                  <span>Level 3, Suite 5 (Wellshare),<br />Cnr Parker St & Barber Avenue,<br />Kingswood NSW 2747</span>
                </div>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-6">
                Our second clinic is coming soon to Kingswood, bringing Exercise Physiology closer to Penrith CBD. Join the waitlist to be first to know when we open.
              </p>

              {waitlistSubmitted ? (
                <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 text-center">
                  <p className="text-accent-dark font-semibold text-sm">🎉 You&apos;re on the list!</p>
                  <p className="text-xs text-muted mt-1">We&apos;ll email you when we open.</p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="First name"
                    required
                    value={waitlistForm.firstName}
                    onChange={(e) => setWaitlistForm({ ...waitlistForm, firstName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    aria-label="First name for waitlist"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    required
                    value={waitlistForm.email}
                    onChange={(e) => setWaitlistForm({ ...waitlistForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    aria-label="Email for waitlist"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white py-2.5 rounded-lg text-sm font-semibold transition-all btn-press disabled:opacity-50"
                  >
                    {isSubmitting ? 'Joining...' : 'Notify Me When We Open'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
