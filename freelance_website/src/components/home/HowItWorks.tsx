'use client'

import { Calendar, ClipboardCheck, TrendingUp } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { motion } from 'framer-motion'

const steps = [
  {
    icon: Calendar,
    title: 'Book Online',
    description: "Choose a time that suits you. No GP referral needed for most services.",
  },
  {
    icon: ClipboardCheck,
    title: 'Get Assessed',
    description: "Your Exercise Physiologist builds a complete picture of your health and goals.",
  },
  {
    icon: TrendingUp,
    title: 'Follow Your Plan',
    description: "Receive a personalised program with ongoing support and adjustments.",
  },
]

export function HowItWorks() {
  return (
    <SectionWrapper className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">How It Works</h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Getting started is simple. Three easy steps to better health.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[16%] right-[16%] h-0.5 bg-gray-200">
            <motion.div
              className="h-full bg-accent origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="text-center relative"
                >
                  {/* Step number */}
                  <div className="relative z-10 w-16 h-16 mx-auto mb-5 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 w-6 h-6 rounded-full bg-accent text-dark text-xs font-bold flex items-center justify-center z-20">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-2">{step.title}</h3>
                  <p className="text-muted leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
