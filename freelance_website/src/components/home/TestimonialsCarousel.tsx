'use client'

import { useRef } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const testimonials = [
  {
    patientName: 'Sarah M.',
    condition: 'Chronic Lower Back Pain',
    rating: 5,
    quote: "After years of back pain, I finally feel like I'm in control. The team at PEP gave me a program that actually works. I can play with my kids again without dreading the pain afterwards.",
  },
  {
    patientName: 'James T.',
    condition: 'ACL Reconstruction Recovery',
    rating: 5,
    quote: "The post-surgery rehab program was incredible. They worked closely with my surgeon and had me back on the footy field in 9 months. Professional, knowledgeable, and genuinely caring.",
  },
  {
    patientName: 'Linda K.',
    condition: 'Type 2 Diabetes Management',
    rating: 5,
    quote: "My HbA1c has dropped significantly since starting exercise physiology. The team made exercise accessible for someone who hadn't been active in years. Medicare rebate made it affordable too!",
  },
  {
    patientName: 'Mark R.',
    condition: 'Workplace Shoulder Injury',
    rating: 5,
    quote: "Workers comp rehab was seamless. They handled all the paperwork with my insurer and focused on getting me back to work safely. Couldn't recommend them enough.",
  },
  {
    patientName: 'Priya S.',
    condition: 'NDIS Participant',
    rating: 5,
    quote: "As an NDIS participant, finding the right provider is hard. PEP made my son feel comfortable from day one. The exercises are fun and he's getting stronger every week.",
  },
  {
    patientName: 'David L.',
    condition: 'Post-Knee Replacement',
    rating: 5,
    quote: "Best decision I made after my knee replacement was coming here. They knew exactly what exercises I needed at each stage. Walking without a limp for the first time in 10 years!",
  },
]

export function TestimonialsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 380
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <SectionWrapper className="section-pad bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-2">
              What Our Patients Say
            </h2>
            <p className="text-muted text-lg">Real results from real people in Penrith.</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
              aria-label="Scroll testimonials left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
              aria-label="Scroll testimonials right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[340px] snap-start bg-white rounded-xl p-6 border border-gray-100 card-hover"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-warm text-warm" />
                ))}
              </div>
              <blockquote className="text-dark leading-relaxed mb-4 text-sm">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-semibold text-dark text-sm">{t.patientName}</p>
                <p className="text-xs text-muted">{t.condition}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <a
            href="https://www.google.com/maps/place/Penrith+Exercise+Physiology"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Read All Reviews on Google →
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
