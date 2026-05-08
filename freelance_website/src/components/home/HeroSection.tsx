'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { TrustBadges } from '@/components/ui/TrustBadges'

export function HeroSection() {
  const expiryDate = process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59'

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-primary to-primary-dark" />
      
      {/* Floating abstract shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-warm/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        {/* 20% OFF Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute top-20 right-4 sm:right-8 lg:right-16"
        >
          <div className="animate-pulse-badge bg-warm text-dark px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            🎉 20% OFF
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Move Better.{' '}
            <span className="text-accent">Feel Stronger.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 mb-4 max-w-2xl leading-relaxed">
            Penrith&apos;s accredited Exercise Physiologists — helping locals recover, move, and live better.
          </p>
          <p className="text-base text-white/60 mb-8 max-w-xl italic">
            Wherever you&apos;re starting from, we&apos;ll meet you there.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-dark px-8 py-4 rounded-full text-base font-bold transition-all duration-200 btn-press shadow-lg hover:shadow-xl"
            >
              Book My Free Consult
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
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
