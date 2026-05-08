import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore all Exercise Physiology services in Penrith — back pain, injury rehab, NDIS, Medicare, sports recovery, chronic disease and more. Book online today.',
}

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Our Services
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            From chronic pain to peak performance — our accredited Exercise Physiologists in Penrith deliver personalised care for every condition.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group block bg-white rounded-xl p-6 border border-gray-100 card-hover relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-bold text-dark mb-1.5 group-hover:text-primary transition-colors">
                        {service.name}
                      </h2>
                      <p className="text-sm text-muted leading-relaxed mb-3">
                        {service.shortDescription}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Not sure which service is right for you?
          </h2>
          <p className="text-white/70 mb-6">
            Book a free initial consultation and let our team guide you to the right treatment path.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center bg-accent hover:bg-accent-dark text-dark px-8 py-3.5 rounded-full font-bold transition-all btn-press"
          >
            Book My Free Consult
          </Link>
        </div>
      </section>
    </div>
  )
}
