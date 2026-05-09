'use client'

import Link from 'next/link'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

export function OfferBanner() {
  const expiryDate = process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59'

  return (
    <SectionWrapper className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-warm via-warm-dark to-warm" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-dark/60 mb-3">
          Limited Time Offer
        </p>
        <h2
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-dark mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          20% OFF
        </h2>
        <p className="text-lg text-dark/80 mb-8 max-w-xl mx-auto">
          All initial consultations at our Cranebrook clinic. Limited spots available.
        </p>

        <div className="flex justify-center mb-8">
          <CountdownTimer expiryDate={expiryDate} variant="banner" />
        </div>

        <Link
          href="/book"
          className="inline-flex items-center bg-dark hover:bg-primary text-white px-8 py-4 rounded-full text-base font-bold transition-all duration-200 btn-press shadow-lg hover:shadow-xl"
        >
          Claim Your Spot →
        </Link>
      </div>
    </SectionWrapper>
  )
}
