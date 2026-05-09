'use client'

import Link from 'next/link'
import { Accordion } from '@/components/ui/Accordion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { faqs } from '@/data/faqs'

export function FaqPreview() {
  const previewFaqs = faqs.slice(0, 5)

  return (
    <SectionWrapper className="section-pad bg-light-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted text-lg">
            Quick answers to common questions about Exercise Physiology.
          </p>
        </div>

        <Accordion items={previewFaqs} />

        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            See All FAQs →
          </Link>
        </div>
      </div>
    </SectionWrapper>
  )
}
