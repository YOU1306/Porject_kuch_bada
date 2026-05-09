'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services } from '@/data/services'
import { SectionWrapper, StaggerContainer, StaggerItem } from '@/components/ui/SectionWrapper'

export function ServicesGrid() {
  return (
    <SectionWrapper className="section-pad bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
            We Can Help With
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From chronic pain to peak performance — our accredited Exercise Physiologists deliver personalised care for every condition.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block bg-white rounded-xl p-6 border border-gray-100 card-hover relative overflow-hidden"
                >
                  {/* Left accent border on hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-dark mb-1.5 group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-3 group-hover:gap-2 transition-all">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  )
}
