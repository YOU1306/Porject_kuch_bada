import type { Metadata } from 'next'
import Link from 'next/link'
import { User, Award, Heart, Target } from 'lucide-react'
import { TrustBadges } from '@/components/ui/TrustBadges'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Meet the accredited Exercise Physiologists at Penrith Exercise Physiology in Cranebrook NSW. ESSA accredited, university-qualified allied health professionals.',
}

const values = [
  { icon: Heart, title: 'Patient-First Care', description: 'Every program is built around your unique needs, goals, and lifestyle.' },
  { icon: Award, title: 'Evidence-Based Practice', description: 'We follow the latest clinical research to deliver effective, measurable outcomes.' },
  { icon: Target, title: 'Accessible to Everyone', description: 'Medicare, NDIS, private health, and workers comp accepted. No barriers to care.' },
]

const team = [
  { name: 'Dr. Emily Chen', title: 'Senior Exercise Physiologist', credentials: 'AEP, ESSA Accredited, BSc, MSc Clinical EP', bio: 'Emily brings 8 years of clinical experience in musculoskeletal rehabilitation and chronic disease management across Western Sydney.' },
  { name: 'Jack Morrison', title: 'Exercise Physiologist', credentials: 'AEP, ESSA Accredited, BSc Exercise & Sports Science', bio: 'Jack specialises in sports rehabilitation, NDIS support, and making exercise accessible and enjoyable for all ages and abilities.' },
  { name: 'Dr. Aisha Patel', title: 'Exercise Physiologist', credentials: 'AEP, ESSA Accredited, BExSc, PhD Candidate', bio: "Aisha's pain science research and clinical expertise in workers' compensation rehabilitation drive evidence-based patient outcomes." },
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            About Penrith Exercise Physiology
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Accredited Exercise Physiologists dedicated to helping Western Sydney move better and feel stronger.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-6">Our Story</h2>
          <div className="space-y-4 text-muted leading-relaxed">
            <p>Penrith Exercise Physiology was founded with a simple mission: to bring high-quality, evidence-based exercise therapy to the people of Western Sydney. Located in the heart of Cranebrook and soon opening at Kingswood, we believe every person deserves access to the life-changing benefits of clinical exercise.</p>
            <p>Our team of ESSA-accredited Exercise Physiologists bring combined decades of experience across musculoskeletal rehabilitation, chronic disease management, sports recovery, NDIS support, and workers&apos; compensation. We&apos;re not just practitioners — we&apos;re locals who understand the Penrith community.</p>
            <p>Whether you&apos;re recovering from surgery, managing a chronic condition, or simply want to move better and feel stronger, our team will meet you wherever you&apos;re starting from and guide you every step of the way.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="bg-white rounded-xl p-6 border border-gray-100 text-center card-hover">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-dark mb-2">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-light-bg rounded-xl p-6 text-center card-hover border border-gray-100">
                <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-5 flex items-center justify-center">
                  <User className="w-12 h-12 text-primary/50" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-primary mb-1">{member.title}</p>
                <p className="text-xs text-muted mb-3">{member.credentials}</p>
                <p className="text-sm text-muted leading-relaxed mb-4">{member.bio}</p>
                <Link href="/book" className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-semibold transition-all btn-press">
                  Book with {member.name.split(' ')[1]}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-4">Accredited & Trusted</h2>
          <p className="text-muted mb-6">All our Exercise Physiologists are accredited by ESSA (Exercise & Sports Science Australia) and hold minimum 4-year university degrees in clinical exercise science.</p>
          <TrustBadges />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/70 mb-6">Book your initial consultation with one of our Exercise Physiologists today.</p>
          <Link href="/book" className="inline-flex items-center bg-accent hover:bg-accent-dark text-dark px-8 py-3.5 rounded-full font-bold transition-all btn-press">
            Book Now — 20% Off
          </Link>
        </div>
      </section>
    </div>
  )
}
