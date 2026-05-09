'use client'

import Link from 'next/link'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { TrustBadges } from '@/components/ui/TrustBadges'

export function FinalCta() {
  return (
    <SectionWrapper className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-dark" />
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Ready to Start Feeling Better?
        </h2>
        <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">
          Take the first step towards better health. Our accredited Exercise Physiologists are ready to help you move better and feel stronger.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link
            href="/book"
            className="bg-accent hover:bg-accent-dark text-dark px-8 py-4 rounded-full text-base font-bold transition-all duration-200 btn-press shadow-lg"
          >
            Book Your 20% Off Initial Consultation
          </Link>
        </div>

        <p className="text-white/50 text-sm mb-8">
          Or call us to chat:{' '}
          <a href="tel:7827160351" className="text-white/80 hover:text-white underline">
            7827160351
          </a>
        </p>

        <div className="flex justify-center">
          <TrustBadges variant="dark" />
        </div>
      </div>
    </SectionWrapper>
  )
}
