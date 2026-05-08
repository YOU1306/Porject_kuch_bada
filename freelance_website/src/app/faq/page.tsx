import type { Metadata } from 'next'
import { faqs, faqCategories } from '@/data/faqs'
import { Accordion } from '@/components/ui/Accordion'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'FAQ about Exercise Physiology in Penrith. Medicare, NDIS, private health, appointments, costs, and more. Get answers from Penrith Exercise Physiology.',
}

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Everything you need to know about Exercise Physiology. Can&apos;t find your answer? Use our chat widget or contact us directly.
          </p>
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category) => {
            const categoryFaqs = faqs.filter((f) => f.category === category)
            return (
              <div key={category} className="mb-10">
                <h2 className="text-xl font-bold text-dark mb-4">{category}</h2>
                <Accordion items={categoryFaqs} />
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-primary py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-3">Still have questions?</h2>
          <p className="text-white/70 mb-6">Our team is happy to help. Get in touch or book your initial consultation.</p>
          <Link href="/book" className="inline-flex items-center bg-accent hover:bg-accent-dark text-dark px-8 py-3.5 rounded-full font-bold transition-all btn-press">
            Book Now
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
    </div>
  )
}
