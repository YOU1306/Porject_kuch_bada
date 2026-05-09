import type { Metadata } from 'next'
import { MapPin, Clock, ExternalLink, Phone } from 'lucide-react'
import { WaitlistForm } from './WaitlistForm'

export const metadata: Metadata = {
  title: 'Our Locations',
  description: 'Visit Penrith Exercise Physiology at Cranebrook (now open) and Kingswood (opening soon). Find directions, opening hours, and contact details.',
}

export default function LocationsPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Our Locations
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Conveniently located in Western Sydney. Now open at Cranebrook, with Kingswood coming soon.
          </p>
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cranebrook */}
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="aspect-video bg-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.0!2d150.7061868!3d-33.7307951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129a54c8c7b8b7%3A0x0!2s111+Andrews+Rd%2C+Cranebrook+NSW+2749!5e0!3m2!1sen!2sau!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Cranebrook Clinic"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">Now Open</span>
                </div>
                <h2 className="text-2xl font-bold text-dark mb-4">Cranebrook Clinic</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex gap-3 text-sm text-muted"><MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" /><span>111 Andrews Rd (inside SnapFitness), Cranebrook NSW 2749</span></div>
                  <div className="flex gap-3 text-sm text-muted"><Clock className="w-4 h-4 shrink-0 mt-0.5 text-primary" /><span>Mon–Fri 7:00am – 7:00pm<br />Saturday 8:00am – 1:00pm<br />Sunday Closed</span></div>
                  <div className="flex gap-3 text-sm text-muted"><Phone className="w-4 h-4 shrink-0 mt-0.5 text-primary" /><a href="tel:7827160351" className="hover:text-primary transition-colors">7827160351</a></div>
                </div>
                <a href="https://www.google.com/maps/place/8+9%2F111+Andrews+Rd,+Cranebrook+NSW+2749" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all btn-press">
                  <ExternalLink className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </div>

            {/* Kingswood */}
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="aspect-video bg-gradient-to-br from-primary/5 to-warm/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-warm/10 mx-auto mb-3 flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-warm" />
                  </div>
                  <p className="text-lg font-bold text-dark">Coming Soon</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-warm animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-warm">Opening Soon</span>
                </div>
                <h2 className="text-2xl font-bold text-dark mb-4">Nepean Health Hub</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex gap-3 text-sm text-muted"><MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" /><span>Level 3, Suite 5 (Wellshare),<br />Cnr Parker St & Barber Avenue,<br />Kingswood NSW 2747</span></div>
                </div>
                <p className="text-sm text-muted mb-6 leading-relaxed">
                  Our second clinic will bring Exercise Physiology services closer to Penrith CBD. Join the waitlist to be the first to know when we open and receive exclusive opening offers.
                </p>
                <WaitlistForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
