// MODIFIED FOR BOOKING/FORM FIX - Professional hero with better color palette
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { TrustBadges } from '@/components/ui/TrustBadges'

export function HeroSection() {
  const expiryDate = process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59'

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* MODIFIED - Sophisticated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#0F4C81]" />
      
      {/* MODIFIED - More subtle floating shapes with cyan accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#00B4D8]/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#1E6BA3]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#FF6B6B]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          {/* MODIFIED - Better positioned and styled offer badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute top-24 right-4 sm:right-8 lg:right-16"
          >
            <div className="animate-pulse-badge bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#FF6B6B]/30 flex items-center gap-2">
              <span className="text-lg">🎉</span>
              <span>20% OFF</span>
            </div>
          </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* MODIFIED - Better text contrast and hierarchy */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-white">Move Better.</span>{' '}
            <span className="text-[#48CAE4]">Feel Stronger.</span>
          </h1>
          
          {/* MODIFIED - Better text contrast */}
          <p className="text-lg sm:text-xl text-white/90 mb-4 max-w-2xl leading-relaxed font-light">
            Penrith&apos;s accredited Exercise Physiologists — helping locals recover, move, and live better.
          </p>
          <p className="text-base text-[#94A3B8] mb-8 max-w-xl italic">
            Wherever you&apos;re starting from, we&apos;ll meet you there.
          </p>

          {/* MODIFIED - CTA buttons with better color contrast */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-[#00B4D8] hover:bg-[#0096C7] text-white px-8 py-4 rounded-full text-base font-bold transition-all duration-200 btn-press shadow-lg hover:shadow-xl hover:shadow-[#00B4D8]/25"
            >
              Book My Free Consult
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border-2 border-white/40 text-white hover:bg-white/15 hover:border-white/60 px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 backdrop-blur-sm"
            >
              See Our Services
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mb-10">
            <TrustBadges variant="dark" />
          </div>

          {/* Countdown Timer */}
          <div>
            <p className="text-sm text-white/60 mb-3 font-medium uppercase tracking-wider">
              Opening Special Ends In:
            </p>
            <CountdownTimer expiryDate={expiryDate} variant="hero" />
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path
            d="M0 60V30C240 50 480 10 720 30C960 50 1200 10 1440 30V60H0Z"
            fill="var(--color-light-bg)"
          />
        </svg>
      </div>
    </section>
  )
}
