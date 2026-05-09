import type { Metadata } from 'next'
import { BookingForm } from './BookingForm'
import { TrustBadges } from '@/components/ui/TrustBadges'

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: 'Book your Exercise Physiology appointment in Penrith. 20% off initial consultations. Medicare, NDIS & private health accepted. Book online or call today.',
}

export default function BookPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Book Your Appointment
          </h1>
          <p className="text-white/70 max-w-xl mx-auto mb-4">
            Opening Special — 20% off your initial consultation. Limited spots available.
          </p>
          <div className="flex justify-center">
            <TrustBadges variant="dark" />
          </div>
        </div>
      </section>

      {/* Booking Form + Scheduler */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Contact Form */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-6">Enquiry & Booking Form</h2>
              <BookingForm />
            </div>

            {/* Right: Scheduler Placeholder */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-4">Online Scheduler</h2>
              <div className="bg-light-bg rounded-lg p-8 text-center border border-dashed border-gray-300 min-h-[400px] flex flex-col items-center justify-center">
                {/* Cliniko / HotDoc Embed Placeholder */}
                {/* 
                  To embed Cliniko booking widget:
                  <iframe
                    src="https://penrithep.cliniko.com/bookings"
                    width="100%"
                    height="600"
                    style={{ border: 'none' }}
                    title="Book Online"
                  />
                */}
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-dark mb-2">Online Booking Coming Soon</h3>
                <p className="text-sm text-muted mb-4 max-w-xs">
                  Our online scheduler is being set up. In the meantime, fill out the form to the left and we&apos;ll contact you within 2 hours.
                </p>
                <a
                  href="tel:7827160351"
                  className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all btn-press"
                >
                  Call to Book: 7827160351
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
