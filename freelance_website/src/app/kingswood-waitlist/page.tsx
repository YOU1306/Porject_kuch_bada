import type { Metadata } from 'next'
import { WaitlistForm } from '@/app/locations/WaitlistForm'
import { MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Kingswood Waitlist — Nepean Health Hub',
  description: 'Join the waitlist for our new Kingswood clinic at Nepean Health Hub. Be first to know when we open and get exclusive offers.',
}

export default function KingswoodWaitlistPage() {
  return (
    <div className="pt-20">
      <section className="min-h-[70vh] flex items-center bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-warm/20 mx-auto mb-6 flex items-center justify-center">
            <MapPin className="w-8 h-8 text-warm" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-warm/20 text-warm text-xs font-bold uppercase tracking-wider mb-4">
            Opening Soon
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Penrith EP is Coming to Kingswood
          </h1>
          <p className="text-lg text-white/70 mb-3">
            Nepean Health Hub — Level 3, Suite 5 (Wellshare),<br />
            Cnr Parker St & Barber Avenue, Kingswood NSW 2747
          </p>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            We&apos;re bringing Exercise Physiology closer to Penrith CBD. Join the waitlist to be the first to know when we open and receive exclusive opening offers.
          </p>
          <div className="max-w-sm mx-auto bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  )
}
