import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { services, getServiceBySlug, getRelatedServices } from '@/data/services'
import { Accordion } from '@/components/ui/Accordion'
import { TrustBadges } from '@/components/ui/TrustBadges'

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: `${service.seoTitle} | Penrith Exercise Physiology`,
      description: service.seoDescription,
      type: 'website',
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const relatedServices = getRelatedServices(service.relatedSlugs)
  const Icon = service.icon

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <Icon className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              {service.name}
            </h1>
            <p className="text-lg text-white/70 mb-6">{service.shortDescription}</p>
            <Link
              href="/book"
              className="inline-flex items-center bg-accent hover:bg-accent-dark text-dark px-6 py-3 rounded-full font-bold transition-all btn-press"
            >
              Book for This Service
            </Link>
          </div>
        </div>
      </section>

      {/* What Is Section */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-6">What is {service.name}?</h2>
          <div className="space-y-4 text-muted leading-relaxed">
            {service.longDescription.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">How We Help</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.howWeHelp.map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 card-hover">
                <div className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-dark mb-1">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-6">Who Is This For?</h2>
          <p className="text-muted leading-relaxed">{service.whoIsThisFor}</p>
        </div>
      </section>

      {/* First Session Timeline */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">
            What to Expect at Your First Session
          </h2>
          <div className="space-y-6">
            {service.firstSession.map((step) => (
              <div key={step.step} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">
                  {step.step}
                </div>
                <div className="flex-1 pb-4 border-b border-gray-100 last:border-0">
                  <h3 className="font-bold text-dark mb-1">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion items={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 text-center">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {relatedServices.map((related) => {
              const RelatedIcon = related.icon
              return (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="group bg-white rounded-xl p-5 border border-gray-100 card-hover text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 mx-auto mb-3 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <RelatedIcon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-dark mb-1 text-sm group-hover:text-primary transition-colors">
                    {related.name}
                  </h3>
                  <span className="text-xs text-primary font-semibold inline-flex items-center gap-0.5">
                    Learn More <ArrowRight className="w-3 h-3" />
                  </span>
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
            Ready to get started?
          </h2>
          <p className="text-white/70 mb-6">
            Book your 20% off initial consultation today.
          </p>
          <div className="mb-6">
            <TrustBadges variant="dark" />
          </div>
          <Link
            href="/book"
            className="inline-flex items-center bg-accent hover:bg-accent-dark text-dark px-8 py-3.5 rounded-full font-bold transition-all btn-press"
          >
            Book My Initial Consultation
          </Link>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalBusiness',
            name: `${service.name} | Penrith Exercise Physiology`,
            description: service.seoDescription,
            url: `https://penrithexercisephysiology.com.au/services/${service.slug}`,
            provider: {
              '@type': 'MedicalBusiness',
              name: 'Penrith Exercise Physiology',
            },
          }).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  )
}
