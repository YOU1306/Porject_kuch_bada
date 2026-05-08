'use client'

import { CountUpNumber } from '@/components/ui/CountUpNumber'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const stats = [
  { value: 500, suffix: '+', label: 'Patients Helped' },
  { value: 10, suffix: '+', label: 'Years Combined Experience' },
  { value: 4.9, suffix: '★', label: 'Google Rating', decimals: 1 },
  { value: 2, suffix: '', label: 'Clinic Locations' },
]

export function StatsBar() {
  return (
    <SectionWrapper className="bg-dark py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent mb-2">
                <CountUpNumber
                  end={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals || 0}
                />
              </div>
              <p className="text-sm sm:text-base text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
